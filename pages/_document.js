import { Html, Head, Main, NextScript } from "next/document";
import Script from "next/script";

export default function Document() {
    return (
        <Html lang="en" className="scroll-smooth">
            <Head>
            {/* Consent Mode v2 defaults: deny everything until the visitor
                chooses in ConsentBanner (audit §1 P1). Must run before GTM. */}
            <Script
                id="consent-mode-defaults"
                strategy="beforeInteractive"
                dangerouslySetInnerHTML={{
                    __html: `window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});try{var c=JSON.parse(localStorage.getItem('tm-consent-v1')||'null');if(c){var a=c.analytics?'granted':'denied',d=c.ads?'granted':'denied';window.gtag('consent','update',{analytics_storage:a,ad_storage:d,ad_user_data:d,ad_personalization:d});}}catch(e){}`,
                }}
            />
            {/* GA4 is owned SOLELY by GTM (container GTM-W6T72F2Z).
                Do NOT add a hardcoded gtag.js / gtag('config') here — it
                double-counts every page_view with the GTM Google tag.
                GTM fires GA4 page_view off the dataLayer 'page_view' event
                pushed by useGTM (history-change auto page-views OFF). */}
            <Script
                   id="google-tag-manager"
                   strategy="beforeInteractive"
                   dangerouslySetInnerHTML={{
                    __html: `(function(w,d,s,l,i){var started=false,evs=['pointerdown','keydown','scroll','touchstart','mousemove'];
                function load(){if(started)return;started=true;evs.forEach(function(e){w.removeEventListener(e,load)});
                w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);}
                evs.forEach(function(e){w.addEventListener(e,load,{passive:true,once:true})});
                function later(){setTimeout(load,2500)}
                if(d.readyState==='complete'){later()}else{w.addEventListener('load',later,{once:true})}
                })(window,document,'script','dataLayer','GTM-W6T72F2Z');`,
                }}
                />

                        
                {/* Meta tags */}
                <meta charSet="UTF-8" />
                <meta name="theme-color" content="#FF5000" />
                <meta name="robots" content="index, follow" />
                
                {/* Favicon and Icons */}
                <link rel="icon" href="/favicon.svg" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <link rel="manifest" href="/manifest.json" />
                
                {/* Resource Hints for Performance (fonts now via next/font, no external font CSS) */}
                <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
                <link rel="dns-prefetch" href="https://cdn.pagesense.io" />
                <link rel="preconnect" href="https://cdn.pagesense.io" crossOrigin="anonymous" />
                
                {/* Per-page canonicals are rendered by each page's <Head>.
                    Do NOT add a global canonical here — it de-indexes service pages. */}
            </Head>
            <body className="">
                {/* Google Tag Manager (noscript) */}
                            
                <noscript>
                    <iframe 
                        src="https://www.googletagmanager.com/ns.html?id=GTM-W6T72F2Z"
                        height="0" 
                        width="0" 
                        style={{display: 'none', visibility: 'hidden'}}
                    />
                </noscript>
                
                <Main />
                <NextScript />
                {/* Zoho CRM Google Ads tracking (zcga.js): fills the hidden #zc_gad field
                    in site forms with the Google Ads click id. */}
                <Script src="https://crm.zoho.com/crm/javascript/zcga.js" id="zoho-zcga" strategy="afterInteractive" />
            </body>
        </Html>
    );
}
