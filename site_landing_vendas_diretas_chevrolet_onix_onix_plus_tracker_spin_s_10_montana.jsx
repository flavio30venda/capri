import React, { useMemo, useState } from "react";

/**
 * Landing Page – Vendas Diretas Chevrolet (Brasil)
 * Autor: ChatGPT
 * Observações importantes:
 * 1) Direitos autorais das imagens: utilize apenas fotos autorizadas pela Chevrolet Brasil
 *    (por exemplo, materiais de imprensa, mídia kit ou imagens com permissão). Evite copiar
 *    diretamente do site sem autorização. Abaixo deixamos "placeholders" para você inserir
 *    URLs oficiais/permitidas.
 * 2) Para publicar: salve este arquivo como `App.jsx` em um projeto Vite/React ou use GitHub Pages.
 * 3) Edite os arrays `MODELOS` e `VERSOES` com preços/condições reais quando tiver.
 * 4) WhatsApp CTAs já configuradas para o número informado.
 */

// =============== CONFIGURAÇÕES =================
const WHATSAPP_NUM = "5564996016800"; // DDI 55 + DDD 64 + número
const WHATSAPP_MSG = encodeURIComponent(
  "Olá! Vim do seu site de Vendas Diretas Chevrolet e quero uma oferta."
);

const publicoAlvo = [
  { id: "cnpj", label: "CNPJ / Frotista" },
  { id: "pcd", label: "PCD" },
  { id: "produtor_rural", label: "Produtor Rural" },
  { id: "taxi", label: "Táxi" },
  { id: "auto_escola", label: "Autoescola" },
  { id: "pf", label: "Pessoa Física" },
];

// Modelos e versões – ajuste conforme disponibilidade 2025/2026
const MODELOS = [
  {
    id: "onix",
    nome: "Onix 2026",
    ano: 2026,
    slug: "onix",
    descricao:
      "Todas as versões do Chevrolet Onix 2026 com condições de Vendas Diretas.",
    // Substitua por URLs oficiais/permitidas
    imagem:
      "https://via.placeholder.com/1200x675.png?text=Onix+2026+%E2%80%93+Insira+foto+oficial",
    versoes: [
      "LT 1.0 MT",
      "LT 1.0 Turbo AT",
      "LTZ 1.0 Turbo AT",
      "RS 1.0 Turbo AT",
      "Premier 1.0 Turbo AT",
    ],
    palavrasChave: [
      "Onix 2026",
      "Chevrolet Onix",
      "Vendas Diretas Onix",
      "PCD Onix",
      "CNPJ Onix",
    ],
  },
  {
    id: "onix_plus",
    nome: "Onix Plus 2026",
    ano: 2026,
    slug: "onix-plus",
    descricao:
      "Sedã Onix Plus 2026 – todas as versões com ofertas para CNPJ, PCD, Táxi e mais.",
    imagem:
      "https://via.placeholder.com/1200x675.png?text=Onix+Plus+2026+%E2%80%93+Insira+foto+oficial",
    versoes: [
      "LT 1.0 MT",
      "LT 1.0 Turbo AT",
      "LTZ 1.0 Turbo AT",
      "Premier 1.0 Turbo AT",
    ],
    palavrasChave: [
      "Onix Plus 2026",
      "Chevrolet Onix Plus",
      "Vendas Diretas Sedã",
      "Táxi Onix Plus",
    ],
  },
  {
    id: "tracker",
    nome: "Tracker 2026",
    ano: 2026,
    slug: "tracker",
    descricao:
      "SUV Chevrolet Tracker 2026 – todas as versões com condições especiais.",
    imagem:
      "https://via.placeholder.com/1200x675.png?text=Tracker+2026+%E2%80%93+Insira+foto+oficial",
    versoes: [
      "MT",
      "AT",
      "LT",
      "LTZ",
      "RS",
      "Premier",
    ],
    palavrasChave: ["Tracker 2026", "SUV Chevrolet", "Tracker Premier", "Tracker RS"],
  },
  {
    id: "spin",
    nome: "Spin 2025",
    ano: 2025,
    slug: "spin",
    descricao: "Chevrolet Spin 2025 – minivan com 5 ou 7 lugares.",
    imagem:
      "https://via.placeholder.com/1200x675.png?text=Spin+2025+%E2%80%93+Insira+foto+oficial",
    versoes: ["LS", "LT", "LTZ", "Premier", "Activ"],
    palavrasChave: ["Spin 2025", "Chevrolet Spin", "7 lugares", "Vendas Diretas Spin"],
  },
  {
    id: "s10",
    nome: "S10 2025",
    ano: 2025,
    slug: "s10",
    descricao:
      "Nova picape Chevrolet S10 2025 – ofertas para Produtor Rural, CNPJ e mais.",
    imagem:
      "https://via.placeholder.com/1200x675.png?text=S10+2025+%E2%80%93+Insira+foto+oficial",
    versoes: ["LS", "LT", "Z71", "High Country"],
    palavrasChave: ["S10 2025", "Picape Chevrolet", "Produtor Rural S10", "Z71"],
  },
  {
    id: "montana",
    nome: "Montana 2025",
    ano: 2025,
    slug: "montana",
    descricao:
      "Chevrolet Montana 2025 – picape intermediária para trabalho e família.",
    imagem:
      "https://via.placeholder.com/1200x675.png?text=Montana+2025+%E2%80%93+Insira+foto+oficial",
    versoes: ["MT", "LT", "LTZ", "Premier", "RS"],
    palavrasChave: ["Montana 2025", "Montana RS", "Vendas Diretas Montana"],
  },
];

// ===============================================

const WhatsAppButton = ({ label = "Falar no WhatsApp" }) => (
  <a
    href={`https://wa.me/${WHATSAPP_NUM}?text=${WHATSAPP_MSG}`}
    target="_blank"
    rel="noreferrer"
    className="fixed bottom-4 right-4 z-50 rounded-full px-5 py-3 shadow-xl bg-green-500 hover:bg-green-600 text-white font-semibold"
  >
    {label}
  </a>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium gap-1">
    {children}
  </span>
);

const Chip = ({ children, active }) => (
  <span
    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border ${
      active ? "bg-black text-white" : "bg-white"
    }`}
  >
    {children}
  </span>
);

const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
    <div className="mb-8">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>
      {subtitle && <p className="text-gray-600 mt-2">{subtitle}</p>}
    </div>
    {children}
  </section>
);

const Hero = () => (
  <div className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white">
    <header className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 px-4 md:px-6 lg:px-8 py-12">
      <div className="flex-1">
        <div className="inline-flex items-center gap-2 mb-4">
          <Badge>Vendas Diretas Chevrolet</Badge>
          <Badge>Entrega Brasil</Badge>
          <Badge>Atendimento Imediato</Badge>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
          Compre seu Chevrolet com condições especiais
        </h1>
        <p className="text-lg text-gray-600 mt-4">
          Ofertas para CNPJ, PCD, Produtor Rural, Táxi, Autoescola e Pessoa Física. Fale
          agora no WhatsApp e receba sua proposta sem compromisso.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {publicoAlvo.map((p) => (
            <Chip key={p.id}>{p.label}</Chip>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUM}?text=${WHATSAPP_MSG}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl px-6 py-3 bg-black text-white font-semibold shadow hover:opacity-90"
          >
            Quero uma Proposta
          </a>
          <a href="#modelos" className="rounded-2xl px-6 py-3 border font-semibold">
            Ver Modelos
          </a>
        </div>
        <p className="text-sm text-gray-500 mt-3">
          Atendimento via WhatsApp: (64) 99601-6800 · Caldas Novas – GO
        </p>
      </div>
      <div className="flex-1">
        <div className="aspect-video w-full bg-white rounded-3xl shadow overflow-hidden">
          <img
            src="https://via.placeholder.com/1200x675.png?text=Chevrolet+Vendas+Diretas+%E2%80%93+Insira+banner+oficial"
            alt="Banner Chevrolet Vendas Diretas"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  </div>
);

function SearchBar({ query, setQuery, filtroPublico, setFiltroPublico }) {
  return (
    <div className="flex flex-col md:flex-row gap-3">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Busque por modelo, versão ou palavra-chave"
        className="flex-1 rounded-xl border px-4 py-3"
      />
      <select
        className="rounded-xl border px-4 py-3"
        value={filtroPublico}
        onChange={(e) => setFiltroPublico(e.target.value)}
      >
        <option value="">Todos os Públicos</option>
        {publicoAlvo.map((p) => (
          <option key={p.id} value={p.id}>
            {p.label}
          </option>
        ))}
      </select>
    </div>
  );
}

const ModeloCard = ({ m }) => (
  <article className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow-md transition">
    <a href={`#${m.slug}`} className="block">
      <div className="aspect-video rounded-xl overflow-hidden bg-gray-100">
        <img src={m.imagem} alt={m.nome} className="w-full h-full object-cover" />
      </div>
      <div className="mt-3">
        <h3 className="text-lg font-bold">{m.nome}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{m.descricao}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {m.versoes.map((v) => (
            <Chip key={v}>{v}</Chip>
          ))}
        </div>
      </div>
    </a>
    <div className="mt-4 flex items-center gap-2">
      <a
        href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
          `Tenho interesse no ${m.nome}. Pode me enviar uma proposta?`
        )}`}
        target="_blank"
        rel="noreferrer"
        className="rounded-xl px-4 py-2 bg-black text-white text-sm font-semibold"
      >
        Pedir Proposta
      </a>
      <a href={`#${m.slug}`} className="rounded-xl px-4 py-2 border text-sm font-semibold">
        Ver Detalhes
      </a>
    </div>
  </article>
);

const LeadForm = () => (
  <form
    onSubmit={(e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.currentTarget).entries());
      alert(
        `Obrigado! Em breve entraremos em contato.\nNome: ${data.nome}\nTelefone: ${data.telefone}\nInteresse: ${data.interesse}`
      );
    }}
    className="rounded-2xl border p-4 bg-white shadow-sm"
  >
    <h3 className="text-lg font-bold">Receba sua proposta exclusiva</h3>
    <p className="text-sm text-gray-600 mb-4">
      Preencha e fale com um consultor agora pelo WhatsApp.
    </p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <input
        name="nome"
        required
        placeholder="Nome completo"
        className="rounded-xl border px-4 py-3"
      />
      <input
        name="telefone"
        required
        placeholder="Telefone/WhatsApp"
        className="rounded-xl border px-4 py-3"
      />
      <select name="publico" className="rounded-xl border px-4 py-3 md:col-span-2">
        {publicoAlvo.map((p) => (
          <option key={p.id} value={p.id}>
            {p.label}
          </option>
        ))}
      </select>
      <select name="interesse" className="rounded-xl border px-4 py-3 md:col-span-2">
        {MODELOS.map((m) => (
          <option key={m.id} value={m.nome}>
            {m.nome}
          </option>
        ))}
      </select>
      <textarea
        name="mensagem"
        placeholder="Descreva sua necessidade (ex.: isenção PCD, frota, taxista)"
        className="rounded-xl border px-4 py-3 md:col-span-2"
      />
    </div>
    <div className="flex gap-3 mt-4">
      <button className="rounded-xl px-5 py-3 bg-black text-white font-semibold">
        Enviar
      </button>
      <a
        href={`https://wa.me/${WHATSAPP_NUM}?text=${WHATSAPP_MSG}`}
        target="_blank"
        rel="noreferrer"
        className="rounded-xl px-5 py-3 border font-semibold"
      >
        Falar no WhatsApp
      </a>
    </div>
    <p className="text-[11px] text-gray-500 mt-3">
      *Este formulário é ilustrativo. Integre com Google Sheets, Make/Zapier ou API do seu CRM.
    </p>
  </form>
);

const SEO = () => (
  <>
    <title>Vendas Diretas Chevrolet – Onix, Onix Plus, Tracker, Spin, S10, Montana</title>
    <meta
      name="description"
      content="Ofertas Chevrolet em Vendas Diretas: CNPJ, PCD, Produtor Rural, Táxi, Autoescola e Pessoa Física. Fale no WhatsApp (64) 99601-6800."
    />
    <meta
      name="keywords"
      content="Chevrolet, Onix 2026, Onix Plus 2026, Tracker 2026, Spin 2025, S10 2025, Montana 2025, Vendas Diretas, CNPJ, PCD, Produtor Rural, Táxi, Autoescola, Pessoa Física, oferta, preço, frota, isenção"
    />
    <meta property="og:title" content="Vendas Diretas Chevrolet – Ofertas" />
    <meta property="og:description" content="Compre seu Chevrolet com benefícios para CNPJ, PCD, Produtor Rural, Táxi, Autoescola e PF." />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://via.placeholder.com/1200x675.png?text=Chevrolet+Vendas+Diretas" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "AutoDealer",
        name: "Vendas Diretas Chevrolet",
        telephone: "+55 64 99601-6800",
        areaServed: "Brazil",
        url: "https://seu-dominio.com",
        sameAs: [
          "https://wa.me/" + WHATSAPP_NUM
        ],
        makesOffer: MODELOS.map((m) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Car", name: m.nome },
        })),
      }),
    }} />
  </>
);

export default function App() {
  const [query, setQuery] = useState("");
  const [filtroPublico, setFiltroPublico] = useState("");

  const resultados = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MODELOS.filter((m) => {
      const texto = [m.nome, m.descricao, ...(m.palavrasChave || []), ...m.versoes].join(
        " "
      ).toLowerCase();
      return q ? texto.includes(q) : true;
    });
  }, [query]);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <SEO />

      {/* NAVBAR */}
      <nav className="backdrop-blur bg-white/70 sticky top-0 z-30 border-b">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="font-extrabold tracking-tight text-xl">Chevrolet Vendas Diretas</a>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#modelos" className="hover:opacity-75">Modelos</a>
            <a href="#ofertas" className="hover:opacity-75">Ofertas</a>
            <a href="#contato" className="hover:opacity-75">Contato</a>
            <a
              href={`https://wa.me/${WHATSAPP_NUM}?text=${WHATSAPP_MSG}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl px-4 py-2 bg-black text-white"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </nav>

      <Hero />

      {/* BUSCA E LISTAGEM */}
      <Section id="modelos" title="Modelos em Destaque" subtitle="Fotos meramente ilustrativas – substitua por imagens oficiais autorizadas pela Chevrolet.">
        <SearchBar
          query={query}
          setQuery={setQuery}
          filtroPublico={filtroPublico}
          setFiltroPublico={setFiltroPublico}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {resultados.map((m) => (
            <ModeloCard key={m.id} m={m} />
          ))}
        </div>
      </Section>

      {/* DETALHES POR MODELO */}
      {MODELOS.map((m) => (
        <Section key={m.id} id={m.slug} title={m.nome} subtitle={m.descricao}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="aspect-video rounded-3xl overflow-hidden bg-gray-100">
              <img src={m.imagem} alt={m.nome} className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="flex flex-wrap gap-2">
                {m.versoes.map((v) => (
                  <Chip key={v}>{v}</Chip>
                ))}
              </div>
              <ul className="list-disc pl-5 mt-4 space-y-2 text-gray-700">
                <li>Condições especiais para {publicoAlvo.map((p) => p.label).join(", ")}</li>
                <li>Possibilidade de faturamento direto da fábrica (consulte regras)</li>
                <li>Assistência na documentação (PCD/CNPJ/Produtor Rural/Táxi)</li>
                <li>Entrega em todo o Brasil – consulte prazos e disponibilidade</li>
              </ul>
              <div className="mt-6 flex gap-3">
                <a
                  href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                    `Olá! Tenho interesse no ${m.nome} (${m.versoes[0]}). Pode me enviar uma oferta?`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl px-5 py-3 bg-black text-white font-semibold"
                >
                  Quero Oferta
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                    `Quero simular ${m.nome} nas versões: ${m.versoes.join(", ")}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl px-5 py-3 border font-semibold"
                >
                  Simular Versões
                </a>
              </div>
            </div>
          </div>
        </Section>
      ))}

      {/* ÁREA DE OFERTAS RÁPIDAS */}
      <Section id="ofertas" title="Ofertas Rápidas" subtitle="Aproveite condições para CNPJ, PCD, Produtor Rural, Táxi, Autoescola e PF.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MODELOS.slice(0, 3).map((m) => (
            <div key={m.id} className="rounded-2xl border p-4">
              <h4 className="font-bold">{m.nome}</h4>
              <p className="text-sm text-gray-600">A partir de*</p>
              <p className="text-3xl font-extrabold">R$ 0.000</p>
              <p className="text-xs text-gray-500">*Insira o preço de Vendas Diretas</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                  `Quero oferta do ${m.nome} em Vendas Diretas.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block rounded-xl px-4 py-2 bg-black text-white text-sm"
              >
                Pedir Oferta
              </a>
            </div>
          ))}
        </div>
      </Section>

      {/* FORMULÁRIO/CONTATO */}
      <Section id="contato" title="Fale com um Consultor" subtitle="Atendimento rápido via WhatsApp ou formulário.">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <LeadForm />
          <div className="lg:col-span-2 rounded-2xl border p-6">
            <h3 className="text-lg font-bold">Palavras-chave (SEO)</h3>
            <p className="text-sm text-gray-600 mt-2">
              Adicione estas e outras palavras-chave no seu GitHub/README e nas páginas do site:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[ 
                "Chevrolet Vendas Diretas",
                "Onix 2026 oferta",
                "Onix Plus 2026 preço",
                "Tracker 2026 desconto",
                "Spin 2025 7 lugares",
                "S10 2025 produtor rural",
                "Montana 2025 frota",
                "CNPJ Chevrolet",
                "PCD Chevrolet",
                "Táxi Chevrolet",
                "Autoescola Chevrolet",
                "Caldas Novas Chevrolet",
              ].map((k) => (
                <Chip key={k}>{k}</Chip>
              ))}
            </div>

            <h3 className="text-lg font-bold mt-6">Dicas para SEO/Anúncios</h3>
            <ul className="list-disc pl-6 mt-2 space-y-2 text-gray-700">
              <li>Publique no GitHub Pages e descreva no README com as mesmas palavras-chave.</li>
              <li>Use títulos claros: "Vendas Diretas Chevrolet – ofertas 2025/2026".</li>
              <li>Crie uma página por modelo (URLs amigáveis: /onix-2026, /s10-2025, ...).</li>
              <li>Integre botão do WhatsApp em todas as páginas e cards.</li>
              <li>Poste no Google Meu Negócio e redes sociais com os mesmos CTAs.</li>
              <li>Nunca use fotos sem permissão; procure mídia oficial/autorizada.</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* RODAPÉ */}
      <footer className="border-t">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10 text-sm text-gray-600">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p><strong>Vendas Diretas Chevrolet</strong></p>
              <p>WhatsApp: (64) 99601-6800 · Caldas Novas – GO</p>
              <p className="text-xs">Imagens meramente ilustrativas. Considere usar fotos oficiais/permitidas da Chevrolet Brasil.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {MODELOS.map((m) => (
                <a key={m.id} href={`#${m.slug}`} className="underline hover:no-underline">
                  {m.nome}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
