import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
const transcript="Olá! Eu sou a VIVA. A voz da tevê Voz de Brasília.\nHá quarenta anos, nossa história se confunde com a história da capital do Brasil.\nSob a direção do jornalista Paulo Fayad, construímos uma trajetória de credibilidade.\nRegistramos acontecimentos. Entrevistamos grandes personalidades. E damos voz à sociedade.\nSão mais de mil entrevistas. Mais de duzentos e sessenta mil seguidores no Instagram.\nDuzentos milhões de visualizações por mês. E uma média de sete milhões por dia.\nAqui, você acompanha os bastidores do poder. Política, economia e justiça. Saúde, cultura e o mundo dos negócios.\nConheça nossos projetos e eventos. O Clube de Permutas. E as dez verticais especializadas do Voz Nius Brasil.\nMais do que informar, conectamos pessoas, instituições, empresas e oportunidades.\nTevê Voz de Brasília. Quatro décadas de história, credibilidade e compromisso com a informação.\nDe Brasília para o Brasil. E para o mundo!";

const asset='viva/voz-de-brasilia-institucional-20261215-v3.wav';
const dest=path.join('public',asset);
const valid=b=>b.length>1200000&&b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WAVE';
async function generate(){
 if(fs.existsSync(dest)&&valid(fs.readFileSync(dest)))return;
 try{const res=await fetch('https://www.vozdebrasilia.com.br/'+asset,{signal:AbortSignal.timeout(8000)});if(res.ok&&/^audio\//i.test(res.headers.get('content-type')||'')){const bytes=Buffer.from(await res.arrayBuffer());if(valid(bytes)){fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,bytes);console.log('VIVA Brasília: gravação existente preservada');return}}}catch{}
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'viva-brasilia-'));
 const env={PATH:process.env.PATH,HOME:dir,TMPDIR:dir,LANG:'C.UTF-8',PYTHONUTF8:'1',OMP_NUM_THREADS:'2',OPENBLAS_NUM_THREADS:'2'};
 const run=(cmd,args,timeout,input)=>{const r=spawnSync(cmd,args,{cwd:dir,env,encoding:'utf8',timeout,input,maxBuffer:2000000});if(r.status!==0)throw Error(cmd.split('/').pop()+': '+String(r.stderr||r.error?.message||'').slice(-650));};
 try{
  run('python3',['-m','venv',path.join(dir,'venv')],30000);
  const python=path.join(dir,'venv','bin','python');
  run(python,['-m','pip','install','--quiet','--disable-pip-version-check','--only-binary=:all:','piper-tts==1.3.0'],120000);
  const root='https://huggingface.co/brunodbarros/piper-tts-pt_BR-helena-medium/resolve/main/';
  const model='pt_BR-helena-medium.onnx';
  for(const name of [model,model+'.json']){
   const res=await fetch(root+name,{signal:AbortSignal.timeout(90000)});if(!res.ok)throw Error('Modelo de voz: HTTP '+res.status);fs.writeFileSync(path.join(dir,name),Buffer.from(await res.arrayBuffer()));
  }
  console.log('VIVA Brasília: gerando apresentação com voz feminina Helena, licença MIT');
  run(path.join(dir,'venv','bin','piper'),['--model',path.join(dir,model),'--output_file',path.join(dir,'voz.wav'),'--length_scale','1.16','--sentence_silence','0.45'],180000,transcript);
  const bytes=fs.readFileSync(path.join(dir,'voz.wav'));if(!valid(bytes))throw Error('Áudio incompleto');
  fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,bytes);
  console.log('VIVA Brasília: WAV integral gerado ('+bytes.length+' bytes)');
 }finally{fs.rmSync(dir,{force:true,recursive:true})}
}
try{await generate()}catch(e){
 console.log('VIVA Brasília: nova gravação indisponível: '+String(e).slice(0,700));
 try{const res=await fetch('https://www.vozdebrasilia.com.br/viva/voz-de-brasilia-institucional-20261215.wav',{signal:AbortSignal.timeout(10000)});const bytes=Buffer.from(await res.arrayBuffer());if(!res.ok||!valid(bytes))throw Error('Gravação anterior indisponível');fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,bytes);console.log('VIVA Brasília: áudio anterior preservado nesta publicação')}catch{}
}
if(fs.existsSync(dest)&&valid(fs.readFileSync(dest))){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'viva-mp3-'));
 const env={PATH:process.env.PATH,HOME:dir,TMPDIR:dir,LANG:'C.UTF-8',PYTHONUTF8:'1'};
 const run=(cmd,args)=>{const r=spawnSync(cmd,args,{cwd:dir,env,encoding:'utf8',timeout:90000,maxBuffer:2000000});if(r.status!==0)throw Error(String(r.stderr||r.error?.message||'').slice(-500));};
 let data=fs.readFileSync(dest),type='audio/wav';
 try{
  const venv=path.join(dir,'venv');
  run('python3',['-m','venv',venv]);
  const py=path.join(venv,'bin','python');
  run(py,['-m','pip','install','--quiet','--disable-pip-version-check','--only-binary=:all:','lameenc==1.8.1']);
  fs.copyFileSync(dest,path.join(dir,'source.wav'));
  fs.writeFileSync(path.join(dir,'convert.py'),[
   'import wave, lameenc',
   'with wave.open("source.wav","rb") as w:',
   '    assert w.getsampwidth() == 2',
   '    pcm=w.readframes(w.getnframes()); rate=w.getframerate(); channels=w.getnchannels()',
   'e=lameenc.Encoder(); e.set_bit_rate(96); e.set_in_sample_rate(rate); e.set_channels(channels); e.set_quality(2)',
   'with open("output.mp3","wb") as f: f.write(e.encode(pcm)+e.flush())'
  ].join('\n'));
  run(py,['convert.py']);
  const mp3=fs.readFileSync(path.join(dir,'output.mp3'));
  if(mp3.length<200000||!(mp3[0]===255&&((mp3[1]&224)===224)))throw Error('MP3 inválido');
  data=mp3;type='audio/mpeg';
  fs.writeFileSync(path.join('public','viva','voz-de-brasilia-institucional-20261215-v3.mp3'),data);
  console.log('VIVA Brasília: MP3 validado ('+data.length+' bytes)');
 }catch(e){console.log('VIVA Brasília: usando WAV validado: '+String(e).slice(0,500))}
 finally{fs.rmSync(dir,{recursive:true,force:true})}
 const routeDir=path.join('app','api','viva-brasilia');
 fs.mkdirSync(routeDir,{recursive:true});
 const route=[
  "export const runtime = 'nodejs';",
  "export const dynamic = 'force-dynamic';",
  'const bytes = Buffer.from('+JSON.stringify(data.toString('base64'))+', "base64");',
  'const mime = '+JSON.stringify(type)+';',
  'function serve(request: Request, head = false) {',
  ' const headers = new Headers({"Content-Type":mime,"Accept-Ranges":"bytes","Cache-Control":"public, max-age=0, must-revalidate"});',
  ' let start=0,end=bytes.length-1,status=200;',
  ' const range=request.headers.get("range");',
  ' if(range){const m=/^bytes=(\\d*)-(\\d*)$/.exec(range);if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+bytes.length}});if(!m[1]){start=Math.max(0,bytes.length-Number(m[2]));}else{start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}if(start>end||start>=bytes.length)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+bytes.length}});status=206;headers.set("Content-Range","bytes "+start+"-"+end+"/"+bytes.length);}',
  ' headers.set("Content-Length",String(end-start+1));',
  ' return new Response(head?null:new Uint8Array(bytes.subarray(start,end+1)),{status,headers});',
  '}',
  'export function GET(request: Request){return serve(request)}',
  'export function HEAD(request: Request){return serve(request,true)}'
 ].join('\n');
 fs.writeFileSync(path.join(routeDir,'route.ts'),route);
 console.log('VIVA Brasília: rota de áudio pronta, '+type+', '+data.length+' bytes');
}else{
 const routeDir=path.join('app','api','viva-brasilia');fs.mkdirSync(routeDir,{recursive:true});
 fs.writeFileSync(path.join(routeDir,'route.ts'),"export function GET(){return new Response('Audio indisponivel',{status:503})}");
}

