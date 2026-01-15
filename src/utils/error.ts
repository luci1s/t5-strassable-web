import axios, { AxiosError } from "axios";

export interface ErrorInfo {
  message: string;
  status?: number;
  statusText?: string;
  originalError?: unknown;
}

/**
 * Traite les erreurs Axios et autres erreurs possibles
 * @param error - L'erreur à traiter
 * @param defaultMessage - Le message par défaut si l'erreur est inconnue
 * @returns Un objet ErrorInfo avec le message et les détails de l'erreur
 */
export function processAxiosError(
  error: unknown,
  defaultMessage: string
): ErrorInfo {
  let message = defaultMessage;
  let status: number | undefined;
  let statusText: string | undefined;

  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError;

    // Extraire le statut HTTP
    status = axiosError.response?.status;
    statusText = axiosError.response?.statusText;

    // Essayer de récupérer le message depuis la réponse
    if (axiosError.response?.data) {
      const data = axiosError.response.data as any;
      if (data.message) {
        message = data.message;
      } else if (data.error) {
        message = data.error;
      }
    }

    // Gérer les erreurs spécifiques par statut
    if (status === 404) {
      message = message || "Ressource non trouvée";
    } else if (status === 401) {
      message = message || "Non authentifié. Veuillez vous reconnecter.";
    } else if (status === 403) {
      message = message || "Vous n'avez pas les permissions pour effectuer cette action";
    } else if (status === 400) {
      message = message || "Données invalides";
    } else if (status === 500) {
      message = message || "Erreur serveur. Veuillez réessayer plus tard.";
    } else if (!message || message === defaultMessage) {
      // Si pas de message spécifique trouvé, utiliser le message du statut ou par défaut
      if (statusText) {
        message = `Erreur: ${statusText}`;
      }
    }
  } else if (error instanceof Error) {
    // Erreur JavaScript standard
    message = error.message || defaultMessage;
  } else if (typeof error === "string") {
    message = error;
  }

  return {
    message,
    status,
    statusText,
    originalError: error,
  };
}

/**
 * Log les erreurs pour le debugging en développement
 */
export function logError(error: unknown, context?: string) {
  if (process.env.NODE_ENV === "development") {
    console.error(`[Error${context ? ` - ${context}` : ""}]`, error);
  }
}
