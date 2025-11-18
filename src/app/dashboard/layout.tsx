'use-client'
import Script from 'next/script'


export default function DashboardLayout({ children }) {
  return (<>
    <link href="https://dpuitpypjghrmhntaclu.supabase.co/storage/v1/object/public/envisify/widget.css" rel="stylesheet" />
    <div className="relative z-100 please-work" id="root"></div>
    <Script async
      src="https://dpuitpypjghrmhntaclu.supabase.co/storage/v1/object/public/envisify/widget.js"
      data-client-key="447640e8a27ade11eec4fcf555c23b6e"></Script>
    {children}
  </>
  )
}

