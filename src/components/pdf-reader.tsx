'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronLeft, ChevronRight, LoaderCircle } from 'lucide-react';
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist';

const assets=(process.env.NEXT_PUBLIC_BASE_PATH||'')+'/pdfjs/';

export default function PdfReader({url,title,expectedPages}:{url:string;title:string;expectedPages:number}){
  const [document,setDocument]=useState<PDFDocumentProxy|null>(null);
  const [page,setPage]=useState(1);
  const [pageInput,setPageInput]=useState('1');
  const [zoom,setZoom]=useState(1);
  const [width,setWidth]=useState(720);
  const [busy,setBusy]=useState(true);
  const [error,setError]=useState('');
  const [pageText,setPageText]=useState('');
  const [revision,setRevision]=useState(0);
  const stage=useRef<HTMLDivElement>(null);
  const paper=useRef<HTMLDivElement>(null);
  const total=document?.numPages??expectedPages;

  useEffect(()=>{
    const element=stage.current;
    if(!element)return;
    const measure=()=>setWidth(element.clientWidth);
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(element);
    return ()=>observer.disconnect();
  },[]);

  useEffect(()=>{
    let disposed=false;
    let task:PDFDocumentLoadingTask|undefined;
    setDocument(null);setBusy(true);setError('');
    setPage(1);setPageInput('1');setPageText('');
    paper.current?.replaceChildren();
    (async()=>{
      try{
        const pdfjs=await import('pdfjs-dist');
        if(disposed)return;
        pdfjs.GlobalWorkerOptions.workerSrc=assets+'pdf.worker.min.mjs';
        task=pdfjs.getDocument({
          url, cMapUrl:assets+'cmaps/',cMapPacked:true,
          standardFontDataUrl:assets+'standard_fonts/',
          wasmUrl:assets+'wasm/',iccUrl:assets+'iccs/',
          enableXfa:false
        });
        const loaded=await task.promise;
        if(!disposed)setDocument(loaded);
      }catch{
        if(!disposed){setBusy(false);setError('The PDF could not be loaded. Retry, or use Download PDF above.');}
      }
    })();
    return ()=>{disposed=true;if(task)void task.destroy().catch(()=>{});};
  },[url,revision]);

  useEffect(()=>{
    if(!document||!paper.current||width<1)return;
    let disposed=false;
    let renderTask:RenderTask|undefined;
    const host=paper.current;
    setBusy(true);setError('');setPageText('');
    (async()=>{
      try{
        const pdfPage=await document.getPage(page);
        if(disposed)return;
        const natural=pdfPage.getViewport({scale:1});
        const fit=Math.max(180,Math.min(width-28,1000))/natural.width;
        const viewport=pdfPage.getViewport({scale:fit*zoom});
        const canvas=window.document.createElement('canvas');
        const pixelRatio=Math.min(window.devicePixelRatio||1,2,Math.sqrt(16000000/(viewport.width*viewport.height)));
        canvas.width=Math.max(1,Math.floor(viewport.width*pixelRatio));
        canvas.height=Math.max(1,Math.floor(viewport.height*pixelRatio));
        canvas.style.width=viewport.width+'px';
        canvas.style.height=viewport.height+'px';
        canvas.setAttribute('role','img');
        canvas.setAttribute('aria-label',title+', page '+page+' of '+document.numPages);
        renderTask=pdfPage.render({canvas,viewport,transform:[pixelRatio,0,0,pixelRatio,0,0],background:'rgb(255,255,255)'});
        await renderTask.promise;
        if(disposed)return;
        host.replaceChildren(canvas);
        setBusy(false);
        try{
          const content=await pdfPage.getTextContent();
          if(!disposed)setPageText(content.items.map(item=>'str' in item?item.str+(item.hasEOL?'\n':' '):'').join('').trim());
        }catch{/* Page images are still available if text extraction is unavailable. */}
      }catch{
        if(!disposed){setBusy(false);setError('This page could not be rendered. Retry, or use Download PDF above.');}
      }
    })();
    return ()=>{disposed=true;renderTask?.cancel();};
  },[document,page,width,zoom,title]);

  function goTo(value:number){
    if(!Number.isFinite(value))return;
    const next=Math.min(total,Math.max(1,Math.trunc(value)));
    setPage(next);setPageInput(String(next));
    stage.current?.scrollTo({top:0,left:0});
  }
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(pageInput.trim())goTo(Number(pageInput));else setPageInput(String(page));
  }

  return <div className="pdf-reader" aria-label={'PDF reader: '+title}>
    <div className="pdf-toolbar">
      <div className="pdf-pagination">
        <button className="pdf-control" type="button" disabled={!document||page<=1} onClick={()=>goTo(page-1)} aria-label="Previous page"><ChevronLeft size={19}/></button>
        <form className="pdf-page-form" onSubmit={submit}><label htmlFor="pdf-page-number">Page</label><input id="pdf-page-number" aria-label="Page number" inputMode="numeric" type="number" min={1} max={total} disabled={!document} value={pageInput} onChange={event=>setPageInput(event.target.value)}/><span>of {total}</span><button type="submit" className="pdf-control pdf-go" disabled={!document}>Go</button></form>
        <button className="pdf-control" type="button" disabled={!document||page>=total} onClick={()=>goTo(page+1)} aria-label="Next page"><ChevronRight size={19}/></button>
      </div>
      <label className="pdf-zoom">Zoom <select value={zoom} onChange={event=>setZoom(Number(event.target.value))} disabled={!document} aria-label="PDF zoom"><option value={1}>Fit width</option><option value={1.25}>125%</option><option value={1.5}>150%</option><option value={2}>200%</option></select></label>
    </div>
    <p className="pdf-status" role="status" aria-live="polite">{error?'Reader unavailable':busy?<><LoaderCircle size={16} className="reader-spinner"/> {document?'Rendering page '+page+'…':'Loading PDF…'}</>:'Page '+page+' of '+total}</p>
    {error&&<div className="pdf-error" role="alert"><p>{error}</p><button className="button secondary" type="button" onClick={()=>setRevision(count=>count+1)}>Retry reader</button></div>}
    <div className="pdf-stage" ref={stage} tabIndex={0} aria-label="Scrollable PDF page" aria-busy={busy}>
      <div ref={paper} className="pdf-paper" aria-hidden={busy||!!error}/>
    </div>
    <details className="pdf-text"><summary>Read or copy extracted page text</summary><p className="muted">Text extracted from the PDF; formatting and image descriptions may differ from the original.</p><div className="pdf-transcript">{busy?'Loading page text…':pageText||'No selectable text was extracted from this page.'}</div></details>
    <noscript><p className="pdf-error">Enable JavaScript to read the PDF on this page, or use the Download PDF button above.</p></noscript>
  </div>;
}
