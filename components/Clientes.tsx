import Image from "next/image";
import { testimonios } from "@/lib/data";

/** Franja de clientes debajo de la portada: logos reales (los mismos de los testimonios) que se intercambian con desenfoque. */
export function Clientes() {
  const conLogo = testimonios.filter((t) => t.logo);
  if (conLogo.length === 0) return null;
  return (
    <div className="clientes">
      <div className="wrap clientes__in">
        <p className="clientes__t">Negocios que ya confían en nosotros</p>
        <ul className="logos" aria-label="Clientes">
          {conLogo.map((t, i) => (
            <li key={t.negocio} style={{ "--d": i } as React.CSSProperties}>
              <span className="logos__in">
                <Image src={t.logo!} width={40} height={40} alt="" />
                <span>{t.negocio}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
