import { useMemo } from 'react';
import type { AuditData } from '../types/audit.types';
import { parseQueryParam } from '../utils/parseAuditData';
import { validateAuditData } from '../utils/validateAuditData';

interface UseAuditDataResult {
  data: AuditData | null;
  error: string | null;
}

export function useAuditData(): UseAuditDataResult {
  return useMemo(() => {
    // Parser les données depuis l'URL
    const parsedData = parseQueryParam();

    if (!parsedData) {
      return {
        data: null,
        error: 'URL invalide ou paramètre "data" manquant. Veuillez utiliser le lien reçu par email.',
      };
    }

    // Valider les données
    if (!validateAuditData(parsedData)) {
      return {
        data: null,
        error: 'Les données de l\'audit sont corrompues ou invalides. Veuillez contacter le support.',
      };
    }

    return {
      data: parsedData,
      error: null,
    };
  }, []);
}
