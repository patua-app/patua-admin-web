import { FileCheck2, LayoutDashboard, ScrollText, ShieldAlert } from "lucide-react";

const sections = [
  {
    title: "Dashboard",
    description: "Contas ativas, animais, anúncios, vendas, adoções, matches e denúncias.",
    icon: LayoutDashboard,
  },
  {
    title: "Denúncias e moderação",
    description: "Triagem IA revisável, evidências, suspensões temporárias e contestações.",
    icon: ShieldAlert,
  },
  {
    title: "Documentos e estabelecimentos",
    description: "Revisão do primeiro credenciamento comercial (CNPJ, CADESP, alvará, CMVS, CMCA, CRMV).",
    icon: FileCheck2,
  },
  {
    title: "Logs e auditoria",
    description: "Consulta de trilha administrativa e histórico pertinente a denúncias.",
    icon: ScrollText,
  },
];

export default function AdminHomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <header className="border-b border-zinc-200 pb-6">
        <h1 className="text-2xl font-semibold tracking-tight">Patuá Admin</h1>
        <p className="mt-1 text-sm text-zinc-600">
          Nível único de permissão no MVP (RF-052 a RF-055).
        </p>
      </header>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <article
              key={section.title}
              className="rounded-lg border border-zinc-200 bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-zinc-700" aria-hidden="true" />
                <h2 className="font-medium">{section.title}</h2>
              </div>
              <p className="mt-2 text-sm text-zinc-600">{section.description}</p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
