'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import GdfCampaignBanner from '@/components/common/GdfCampaignBanner';
export default function GdfInternalPagesBanner() {
 const pathname=usePathname();
 const [host,setHost]=useState<HTMLElement|null>(null);
 useEffect(()=>{
 if(!pathname || pathname==='/' || pathname==='/inicio'){setHost(null);return;}
 let node:HTMLElement|null=null;
 const attach=()=>{const header=document.querySelector('header');if(!header)return;if(node?.isConnected)return;node=document.createElement('div');node.dataset.gdfInternal='333919';header.insertAdjacentElement('afterend',node);setHost(node);};
 attach();const observer=new MutationObserver(attach);observer.observe(document.body,{childList:true,subtree:true});
 return()=>{observer.disconnect();node?.remove();setHost(null);};
 },[pathname]);
 return host?createPortal(<GdfCampaignBanner placement="sitewide"/>,host):null;
}
