import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
const transcript="Olá! Eu sou a VIVA, a voz da TV Voz de Brasília.\nHá quarenta anos, nossa história se confunde com a história da capital do Brasil.\nSob a direção do jornalista Paulo Fayad, construímos uma trajetória de credibilidade, registrando acontecimentos, entrevistando grandes personalidades e dando voz à sociedade.\nSão mais de mil entrevistas, mais de duzentos e sessenta mil seguidores no Instagram, duzentos milhões de visualizações mensais e uma média de sete milhões de visualizações diárias.\nAqui, você acompanha os bastidores do poder, a política, a economia, a justiça, a saúde, a cultura e o mundo dos negócios.\nConheça também nossos projetos, eventos, o Clube de Permutas e as dez verticais especializadas do Voz News Brasil.\nMais do que informar, conectamos pessoas, instituições, empresas e oportunidades.\nTV Voz de Brasília. Quatro décadas de história, credibilidade e compromisso com a informação. De Brasília para o Brasil e para o mundo!";

const asset='viva/voz-de-brasilia-institucional-20261215.wav';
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
  run(path.join(dir,'venv','bin','piper'),['--model',path.join(dir,model),'--output_file',path.join(dir,'voz.wav'),'--length_scale','1.10','--sentence_silence','0.30'],180000,transcript.replace(/\n/g,' '));
  const bytes=fs.readFileSync(path.join(dir,'voz.wav'));if(!valid(bytes))throw Error('Áudio incompleto');
  fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,bytes);
  console.log('VIVA Brasília: WAV integral gerado ('+bytes.length+' bytes)');
 }finally{fs.rmSync(dir,{force:true,recursive:true})}
}
try{await generate()}catch(e){console.log('VIVA Brasília: gravação indisponível; demais funções do portal preservadas: '+String(e).slice(0,700))}
