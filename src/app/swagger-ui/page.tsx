'use client';

import dynamic from 'next/dynamic';
import Head from 'next/head';
import 'swagger-ui-react/swagger-ui.css';

const SwaggerUI = dynamic(() => import('swagger-ui-react'), {
  ssr: false,
  loading: () => <div className="flex justify-center items-center min-h-screen">Loading API Documentation...</div>
});

export default function SwaggerUIPage() {
  return (
    <>
      <Head>
        <title>Bus Booking System - API Documentation</title>
        <meta name="description" content="OpenAPI documentation for Bus Booking System" />
      </Head>
      <div className="min-h-screen bg-white">
       <div className="bg-white min-h-screen">
          <SwaggerUI
            url="/api/openapi"
            deepLinking={true}
            tryItOutEnabled={true}
          />
        </div>
      </div>
      <style jsx global>{`
        body {
          background-color: white !important;
        }
        .swagger-ui {
          background-color: white !important;
        }
        .swagger-ui .topbar {
          display: none;
        }
      `}</style>
    </>
  );
}