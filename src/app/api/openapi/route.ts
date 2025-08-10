import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

export async function GET(request: NextRequest) {
  try {
    const openApiPath = path.join(process.cwd(), 'public', 'openapi.yaml');
    const yamlContent = fs.readFileSync(openApiPath, 'utf8');
    
    // Parse YAML and convert to JSON for better API consumption
    const openApiSpec = yaml.load(yamlContent);
    
    // Check if client prefers YAML
    const acceptHeader = request.headers.get('accept');
    if (acceptHeader?.includes('application/x-yaml') || acceptHeader?.includes('text/yaml')) {
      return new NextResponse(yamlContent, {
        headers: {
          'Content-Type': 'application/x-yaml',
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }
    
    return NextResponse.json(openApiSpec, {
      headers: {
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('Error loading OpenAPI spec:', error);
    return NextResponse.json(
      { error: 'OpenAPI specification not found' },
      { status: 500 }
    );
  }
}