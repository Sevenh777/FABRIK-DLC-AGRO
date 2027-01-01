// Materiais sem luz própria (barro, pintura de pista, água espirrada) não escurecem sozinhos à noite.
// Quem cria um deles registra aqui; a luz do dia aplica o mesmo escurecimento a todos.
const list=[];let now=null;
export function unlit(material){const base=material.color.clone();list.push([material,base]);if(now)material.color.multiply(now);return material;}
export function dimUnlit(tint){now=tint.clone();for(const [m,base] of list)m.color.copy(base).multiply(now);}
