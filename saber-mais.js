const services = {
    "design-grafico": {
        title: "Design Gráfico",
        image: "./img/Design Gráfico.png",
        imageAlt: "Exemplo de peça de design gráfico",
        lead: "Dê à sua marca uma imagem clara e profissional.",
        description: "Criamos identidade visual, flyers e materiais gráficos para apresentar os seus produtos e serviços.",
        highlights: [
            "Flyers e cartazes para divulgar ofertas e campanhas.",
            "Identidade visual para ajudar a sua marca a ser reconhecida.",
            "Materiais gráficos alinhados com a comunicação do seu negócio."
        ]
    },
    "gestao-redes-sociais": {
        title: "Gestão de Redes Sociais",
        image: "./img/servicos/gestao-redes-sociais.svg",
        imageAlt: "Ilustração de publicações para redes sociais",
        lead: "Mantenha a presença da sua marca ativa e coerente nas redes sociais.",
        description: "Planeamos e criamos conteúdos alinhados com a identidade e os objetivos do seu negócio.",
        highlights: [
            "Planeamento de conteúdos para as redes da sua marca.",
            "Criação de publicações para comunicar produtos e serviços.",
            "Uma presença digital mais consistente."
        ]
    },
    "trafego-pago": {
        title: "Gestão de Tráfego Pago",
        image: "./img/Trafego Pago.png",
        imageAlt: "Ilustração de uma campanha de tráfego pago",
        lead: "Promova os seus produtos e serviços através de campanhas digitais.",
        description: "Planeamos e acompanhamos campanhas de anúncios com objetivos definidos para a sua marca.",
        highlights: [
            "Planeamento da campanha de acordo com o que pretende divulgar.",
            "Estruturação de anúncios para plataformas digitais.",
            "Acompanhamento da campanha e dos seus resultados."
        ]
    },
    "cobertura-eventos": {
        title: "Cobertura de Eventos",
        image: "./img/Fotografia.png",
        imageAlt: "Fotógrafo a registar um evento",
        lead: "Registe e partilhe os momentos importantes do seu evento.",
        description: "Fazemos cobertura em fotografia e vídeo para guardar a experiência e apoiar a divulgação do evento.",
        highlights: [
            "Registo dos principais momentos do evento.",
            "Fotografia e vídeo para recordar e partilhar.",
            "Conteúdos que ajudam a mostrar a experiência do evento."
        ]
    },
    "videos-publicitarios": {
        title: "Vídeos Publicitários",
        image: "./img/Estúdio Criativo_ Edição e Conteúdo.png",
        imageAlt: "Exemplo de material para produção de vídeo publicitário",
        lead: "Apresente os seus produtos e serviços de forma dinâmica.",
        description: "Produzimos vídeos publicitários para comunicar a mensagem da sua marca e apoiar a divulgação digital.",
        highlights: [
            "Vídeos para apresentar produtos ou serviços.",
            "Conteúdos pensados para divulgar a sua marca.",
            "Uma forma visual de explicar o que o seu negócio oferece."
        ]
    },
    "desenvolvimento-web": {
        title: "Desenvolvimento Web",
        image: "./img/Espaço moderno de desenvolvimento web.png",
        imageAlt: "Ilustração de uma página web em desenvolvimento",
        lead: "Dê à sua marca um espaço profissional na internet.",
        description: "Desenvolvemos sites responsivos para apresentar a sua empresa, os seus serviços e as formas de contacto.",
        highlights: [
            "Apresentação organizada da sua marca e dos seus serviços.",
            "Experiência adaptada a computadores e telemóveis.",
            "Informações e contactos acessíveis aos seus potenciais clientes."
        ]
    }
};

const params = new URLSearchParams(window.location.search);
const serviceSlug = params.get("servico");
const service = Object.prototype.hasOwnProperty.call(services, serviceSlug)
    ? services[serviceSlug]
    : null;
const serviceInfo = document.querySelector("#service-info");
const notFound = document.querySelector("#service-not-found");

if (service) {
    document.title = `${service.title} | SDH Media`;
    document.querySelector("#service-title").textContent = service.title;
    document.querySelector("#service-lead").textContent = service.lead;
    document.querySelector("#service-description").textContent = service.description;

    const image = document.querySelector("#service-image");
    image.src = service.image;
    image.alt = service.imageAlt;

    const highlights = document.querySelector("#service-highlights");
    service.highlights.forEach((highlight) => {
        const item = document.createElement("li");
        item.textContent = highlight;
        highlights.append(item);
    });

    document.querySelector("#service-order-link").href =
        `./encomenda.html?servico=${encodeURIComponent(serviceSlug)}`;
    serviceInfo.hidden = false;
} else {
    notFound.hidden = false;
}
