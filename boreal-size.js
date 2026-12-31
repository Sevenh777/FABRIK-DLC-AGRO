// A barra mantém a altura e a distância do engate FABSE7. O centro avança
// para que os implementos e as posições dos pinos dos saves continuem válidos.
const scale=1.64,cm=scale*.01442/4.65,center=.72;
const support=center-20*cm,base=410*cm;
export const BOREAL=Object.freeze({scale,cm,center,support,base,track:175*cm,width:87*cm,
 half:228*cm,nose:center+351*cm,tail:1.14,door:center+152*cm,
 front:support+base/2,rear:support-base/2});
