import { sorveteria } from '../data/sorveteria';

/** Monta o link wa.me com a mensagem codificada. */
export function linkWhatsApp(
  mensagem: string = sorveteria.whatsapp.mensagemPadrao,
  numero: string = sorveteria.whatsapp.numero,
): string {
  return `https://wa.me/${numero.replace(/\D/g, '')}?text=${encodeURIComponent(mensagem)}`;
}
