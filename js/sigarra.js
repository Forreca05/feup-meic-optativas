// Ficha mais recente que encontrei de cada cadeira do M.EIC no SIGARRA: [id da ocorrência, ano letivo].
// Para atualizar, abre a ficha nova e copia o número que vem depois de pv_ocorrencia_id= no endereço.
const SIGARRA = {
  LGP: [518810, "2023/24"], GEE: [486255, "2021/22"], MK: [540692, "2024/25"], O: [486260, "2021/22"],
  ASMA: [586786, "2026/27"], CAC: [540604, "2024/25"], PLN: [501949, "2022/23"], ASSO: [540603, "2024/25"],
  ER: [518816, "2023/24"], MFS: [503981, "2022/23"], CPM: [501940, "2022/23"], EDAA: [486254, "2021/22"],
  PLR: [540695, "2024/25"], DDJD: [560275, "2025/26"], SAM: [540698, "2024/25"], CPA: [543565, "2024/25"],
  GRS: [486256, "2021/22"], SETR: [501954, "2022/23"], GSAI: [486284, "2021/22"], SR: [560285, "2025/26"],
  SSI: [540697, "2024/25"], BDNR: [486269, "2021/22"], GSSI: [518820, "2023/24"], TBD: [560289, "2025/26"]
};
const SIGARRA_PLANO = "https://sigarra.up.pt/feup/pt/cur_geral.cur_planos_estudos_view?pv_ano_lectivo=2025&pv_plano_id=31204&pv_tipo_cur_sigla=";
function linkSigarra(sigla){
  const f = SIGARRA[sigla];
  return f ? { url: "https://sigarra.up.pt/feup/pt/ucurr_geral.ficha_uc_view?pv_ocorrencia_id=" + f[0], texto: "Ficha no SIGARRA (" + f[1] + ")" }
           : { url: SIGARRA_PLANO, texto: "Plano no SIGARRA" };
}
