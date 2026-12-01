// Logo oficial do Alerta Golpe (arquivo public/logo-alerta-golpe.png).
// A imagem já traz o nome, então não há mais marca e nome separados.
const LOGO_SRC = './logo-alerta-golpe.png'

export function LogoMark({ className = 'size-9' }) {
  return (
    <img
      src={LOGO_SRC}
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`${className} object-contain`}
    />
  )
}

export default function Logo({ compact = false }) {
  return (
    <img
      src={LOGO_SRC}
      alt="Alerta Golpe"
      draggable="false"
      className={`${compact ? 'h-12' : 'h-16'} w-auto object-contain`}
    />
  )
}
