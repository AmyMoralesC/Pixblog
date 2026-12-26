import type { Remark } from "../types/article.types";

/** JSONPlaceholder comments have no replies; these stand in for them. */
export const replies: Remark[] = [
  { user: "pixel_errante", likes: 12, text: { es: "Me pasó exactamente lo mismo.", en: "The exact same thing happened to me." } },
  { user: "mar.noventa", likes: 8, text: { es: "No lo había visto así, buen punto.", en: "I hadn't seen it that way, good point." } },
  { user: "tanque_sin_escudo", likes: 21, text: { es: "Yo lo jugaría otra vez solo por esa escena.", en: "I'd play it again just for that scene." } },
  { user: "nina_glitch", likes: 5, text: { es: "Totalmente de acuerdo contigo.", en: "I completely agree with you." } },
  { user: "ruta66bits", likes: 17, text: { es: "A mí me convenció menos, pero entiendo por qué gusta.", en: "It won me over less, but I get why people like it." } },
  { user: "ofelia.exe", likes: 3, text: { es: "¿En qué plataforma lo jugaste?", en: "Which platform did you play it on?" } },
  { user: "capitan_lag", likes: 34, text: { es: "Con mi conexión ni siquiera llegué a esa parte.", en: "With my connection I never even got to that part." } },
  { user: "dos_vidas", likes: 9, text: { es: "Ojalá hagan una segunda parte.", en: "I hope they make a second one." } },
  { user: "saveroom", likes: 26, text: { es: "La música de ese momento es lo mejor.", en: "The music in that moment is the best part." } },
  { user: "teo_speedrun", likes: 14, text: { es: "Hay una forma de saltárselo en dos minutos.", en: "There's a way to skip it in two minutes." } },
  { user: "luna_coop", likes: 7, text: { es: "Gracias por explicarlo, no lo había entendido.", en: "Thanks for explaining, I hadn't understood it." } },
  { user: "el_modder", likes: 19, text: { es: "Ya están trabajando en un mod para eso.", en: "Someone is already working on a mod for that." } },
];
