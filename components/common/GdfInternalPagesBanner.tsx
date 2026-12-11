'use client';
import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import {createPortal} from 'react-dom';
import GdfCampaignBanner from '@/components/common/GdfCampaignBanner';
export default function GdfInternalPagesBanner(){
 const path=usePathname();
 const [slot,setSlot]=useState<HTMLElement|null>(null);
 useEffect(()=>{
 if(!path||path==='/'||path==='/inicio'){setSlot(null);return;}
 const node=document.createElement('div');
 const place=()=>{const h=document.querySelector('header');if(h&&h.nextElementSibling!==node){h.insertAdjacentElement('afterend',node);setSlot(node);}};
 place();const obs=new MutationObserver(place);obs.observe(document.body,{childList:true,subtree:true});
 return()=>{obs.disconnect();node.remove();};
 },[path]);
 return slot&&path!=='/'&&path!=='/inicio'?createPortal(<GdfCampaignBanner placement="sitewide"/>,slot):null;
}
