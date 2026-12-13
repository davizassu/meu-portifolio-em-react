interface Props {
  texto: string;
  cor?: string;
}

export default function Tag({ texto, cor = "rosa" }: Props) {
  const estilos: { [chave: string]: string } = {
    rosa: "border-[#f0197d] text-[#f0197d] bg-[#f0197d]/10",
    roxo: "border-[#7c3aed] text-[#a78bfa] bg-[#7c3aed]/10",
    azul: "border-[#3b82f6] text-[#93c5fd] bg-[#3b82f6]/10",
    ciano: "border-[#06b6d4] text-[#67e8f9] bg-[#06b6d4]/10",
  };

  const classeCor = estilos[cor] || estilos.rosa;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold tracking-wide ${classeCor}`}
      style={{ fontFamily: "var(--font-body)" }}
    >
      {texto}
    </span>
  );
}
