import React, {useEffect} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function ApiReference(): React.ReactElement {
  const specUrl = useBaseUrl('/openapi.yaml');

  useEffect(() => {
    // @ts-ignore
    if (typeof window !== 'undefined' && window.SwaggerUIBundle) {
      initSwaggerUI(specUrl);
    }
  }, [specUrl]);

  return (
    <Layout title="API Reference" description="Interactive Pixieset API reference">
      <Head>
        <link
          rel="stylesheet"
          href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css"
        />
        <script
          src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"
          onLoad={`window.__swaggerSpecUrl=${JSON.stringify(specUrl)};initSwaggerUIIfReady()`}
        />
      </Head>
      <main style={{padding: '2rem 0'}}>
        <div id="swagger-ui" />
      </main>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            function initSwaggerUIIfReady() {
              if (window.SwaggerUIBundle) {
                initSwaggerUI(window.__swaggerSpecUrl);
              }
            }
            function initSwaggerUI(url) {
              window.SwaggerUIBundle({
                url: url,
                dom_id: '#swagger-ui',
                presets: [
                  window.SwaggerUIBundle.presets.apis,
                  window.SwaggerUIBundle.SwaggerUIStandalonePreset,
                ],
                layout: 'BaseLayout',
                deepLinking: true,
                defaultModelsExpandDepth: 1,
                defaultModelExpandDepth: 1,
              });
            }
          `,
        }}
      />
    </Layout>
  );
}
