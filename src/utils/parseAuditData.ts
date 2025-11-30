import type { AuditData } from '../types/audit.types';

export function parseQueryParam(): AuditData | null {
  try {
    // Récupérer les query params depuis l'URL
    const params = new URLSearchParams(window.location.search);
    const dataParam = params.get('data');

    if (!dataParam) {
      console.error('❌ Paramètre "data" manquant dans l\'URL');
      return null;
    }

    // Décoder le base64 avec support UTF-8
    const binaryString = atob(dataParam);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const decodedString = new TextDecoder('utf-8').decode(bytes);

    // Parser le JSON
    const parsedData = JSON.parse(decodedString) as AuditData;

    return parsedData;
  } catch (error) {
    if (error instanceof Error) {
      console.error('❌ Erreur lors du parsing des données:', error.message);
    }
    return null;
  }
}
