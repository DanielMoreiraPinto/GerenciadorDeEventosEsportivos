const roleSwitch = document.querySelector("#participant-mode");
const roleLabels = document.querySelectorAll("[data-user-role]");
const participantProfileKey = "cadastro-participante";
const defaultParticipantProfile = {
  nome: "Joana Silva",
  cpf: "000.000.000-00",
  email: "joana.silva@example.com",
  idade: "28",
};
const registeredParticipantsStorageKey = "participantes-cadastrados";
const defaultRegisteredParticipants = [
  "Joana Silva",
  "Camila Rocha",
  "Lucas Ferreira",
  "Tiago Nunes",
  "Rafael Souza",
  "Pedro Alves",
  "Ana Beatriz Costa",
  "Beatriz Lima",
  "Helena Duarte",
  "Igor Mendes",
  "Diego Martins",
  "Sofia Teixeira",
  "André Lima",
  "Renata Pires",
  "Marina Lopes",
];
const storedRegisteredParticipants = localStorage.getItem(registeredParticipantsStorageKey);
const registeredParticipants = storedRegisteredParticipants
  ? JSON.parse(storedRegisteredParticipants)
  : [];
let registeredParticipantsChanged = !storedRegisteredParticipants;
defaultRegisteredParticipants.forEach((name) => {
  if (!registeredParticipants.includes(name)) {
    registeredParticipants.push(name);
    registeredParticipantsChanged = true;
  }
});
const storedParticipantProfile = localStorage.getItem(participantProfileKey);
let participantProfile = storedParticipantProfile
  ? { ...defaultParticipantProfile, ...JSON.parse(storedParticipantProfile) }
  : { ...defaultParticipantProfile };
if (!registeredParticipants.includes(participantProfile.nome)) {
  registeredParticipants.push(participantProfile.nome);
  registeredParticipantsChanged = true;
}
if (registeredParticipantsChanged) {
  localStorage.setItem(registeredParticipantsStorageKey, JSON.stringify(registeredParticipants));
}
const isParticipant = localStorage.getItem("perfil") === "participante";
const channelStorageKey = "canais-texto";
const defaultTextChannels = [
  {
    id: "canal-volei-17",
    name: "Vôlei das quintas",
    eventIds: ["volei-quinta"],
    members: ["organizador", "participante"],
    messages: [
      {
        type: "system",
        author: "Sistema",
        text: "Resumo do evento: Vôlei · quinta-feira, 17/12/2026, 20:00–22:00 · Arena do Lago · 12 vagas · mensalista R$ 25,00 · avulso R$ 35,00.",
      },
      {
        authorId: "participant",
        text: "Confirmo minha presença no jogo!",
      },
      {
        author: "Pedro Alves",
        text: "Vou chegar um pouco antes para aquecer.",
      },
      {
        author: "Ana Beatriz Costa",
        text: "Levo a bola para o aquecimento.",
      },
    ],
  },
];
const storedTextChannels = localStorage.getItem(channelStorageKey);
let textChannels = storedTextChannels ? JSON.parse(storedTextChannels) : defaultTextChannels;
if (!storedTextChannels) {
  localStorage.setItem(channelStorageKey, JSON.stringify(textChannels));
}
const exampleTextChannel = textChannels.find((channel) => channel.id === "canal-volei-17");
if (exampleTextChannel && exampleTextChannel.name !== "Vôlei das quintas") {
  exampleTextChannel.name = "Vôlei das quintas";
  localStorage.setItem(channelStorageKey, JSON.stringify(textChannels));
}
const participantEventsKey = "eventos-participante";
const storedParticipantEvents = localStorage.getItem(participantEventsKey);
let participantEventIds = storedParticipantEvents
  ? JSON.parse(storedParticipantEvents)
  : ["volei-quinta"];

if (isParticipant && !storedParticipantEvents) {
  localStorage.setItem(participantEventsKey, JSON.stringify(participantEventIds));
}

function updateRole(isParticipant) {
  const role = isParticipant ? "Participante" : "Organizador";
  roleLabels.forEach((label) => {
    label.textContent = role;
  });
  document.querySelectorAll("[data-user-name]").forEach((label) => {
    label.textContent = isParticipant ? participantProfile.nome : "Ledo Machado";
  });
  document.querySelectorAll("[data-participant-name]").forEach((label) => {
    label.textContent = participantProfile.nome;
  });
  if (roleSwitch) {
    roleSwitch.setAttribute("aria-label", `Alternar para ${isParticipant ? "organizador" : "participante"}`);
  }
}

if (roleSwitch) {
  roleSwitch.checked = isParticipant;
  roleSwitch.addEventListener("change", () => updateRole(roleSwitch.checked));
}

updateRole(isParticipant);

const currentPage = window.location.pathname.split("/").pop();
const currentEventId = (() => {
  const requestedEventId = new URLSearchParams(window.location.search).get("evento");
  if (requestedEventId) {
    return requestedEventId;
  }
  if (currentPage === "evento-domingo.html" || currentPage === "editar-domingo.html") {
    return "volei-domingo";
  }
  if (currentPage === "evento.html" || currentPage === "editar-evento.html") {
    return "volei-quinta";
  }
  return null;
})();
const closedEventStorageKey = "eventos-encerrados";
const closedEventIds = JSON.parse(localStorage.getItem(closedEventStorageKey) || '["volei-10-dez"]');
const isCurrentEventClosed = currentEventId !== null && closedEventIds.includes(currentEventId);

if (["evento.html", "evento-domingo.html", "editar-evento.html", "editar-domingo.html"].includes(currentPage) && isCurrentEventClosed) {
  window.location.replace(`evento-encerrado.html?evento=${encodeURIComponent(currentEventId)}`);
} else if (currentPage === "execucao-evento.html" && isCurrentEventClosed) {
  window.location.replace(`partidas-evento.html?evento=${encodeURIComponent(currentEventId)}`);
}

if (isParticipant) {
  const participantRedirects = {
    "novo.html": "perfil.html",
    "novo-canal.html": "canais.html",
    "novo-evento.html": "eventos.html",
    "novo-esporte.html": "eventos.html",
    "gerenciar.html": "eventos.html",
    "gerenciar-esportes.html": "eventos.html",
    "avaliar-participantes.html": "eventos.html",
    "financeiro-geral.html": "eventos.html",
    "editar-evento.html": "evento.html",
    "editar-domingo.html": "evento-domingo.html",
    "financeiro-baixa-lucas.html": "financeiro.html",
    "financeiro-baixa-rafael.html": "financeiro.html",
    "financeiro-baixa-tiago.html": "financeiro.html",
  };
  if (participantRedirects[currentPage]) {
    window.location.replace(participantRedirects[currentPage]);
  } else if ((currentPage === "execucao-evento.html" || currentPage === "fotos-evento.html") && !isCurrentEventClosed) {
    window.location.replace(currentEventId === "volei-domingo" ? "evento-domingo.html" : "evento.html");
  }
} else if (currentPage === "perfil.html") {
  window.location.replace("novo.html");
}

const backNavigation = {
  "novo.html": { href: "painel.html", label: "Voltar ao painel" },
  "novo-evento.html": { href: "eventos.html", label: "Voltar aos eventos" },
  "novo-esporte.html": { href: "novo.html", label: "Voltar para Novo" },
  "novo-canal.html": { href: "canais.html", label: "Voltar aos canais" },
  "editar-evento.html": { href: "evento.html", label: "Voltar ao evento" },
  "editar-domingo.html": { href: "evento-domingo.html", label: "Voltar ao evento" },
  "gerenciar-esportes.html": { href: "gerenciar.html", label: "Voltar para Gerenciar" },
  "avaliar-participantes.html": { href: "gerenciar.html", label: "Voltar para Gerenciar" },
  "perfil.html": { href: "painel.html", label: "Voltar ao painel" },
  "financeiro-geral.html": { href: "gerenciar.html", label: "Voltar para Gerenciar" },
  "financeiro-baixa-lucas.html": { href: "financeiro.html#lucas", label: "Voltar ao financeiro" },
  "financeiro-baixa-rafael.html": { href: "financeiro.html#rafael", label: "Voltar ao financeiro" },
  "financeiro-baixa-tiago.html": { href: "financeiro.html#tiago", label: "Voltar ao financeiro" },
};
const backLinkTarget = backNavigation[currentPage];
if (backLinkTarget) {
  const backLink = document.createElement("a");
  backLink.className = "back-link";
  backLink.href = backLinkTarget.href;
  backLink.setAttribute("aria-label", backLinkTarget.label);
  backLink.title = backLinkTarget.label;
  backLink.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7 7-7-7 7-7"/></svg>';

  if (currentPage === "novo-esporte.html" && new URLSearchParams(window.location.search).get("retorno") === "gerenciar-esportes") {
    backLink.href = "gerenciar-esportes.html";
    backLink.setAttribute("aria-label", "Voltar aos esportes cadastrados");
    backLink.title = "Voltar aos esportes cadastrados";
  }

  document.querySelector(".brand").prepend(backLink);
}

document.querySelectorAll(".tabbar").forEach((tabbar) => {
  tabbar.setAttribute("aria-label", isParticipant ? "Seções do participante" : "Seções do organizador");
  tabbar.dataset.role = isParticipant ? "participante" : "organizador";
  if (isParticipant) {
    const personalTab = tabbar.querySelector('a[href="novo.html"]');
    if (personalTab) {
      personalTab.href = "perfil.html";
      personalTab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2z"/></svg>Eu';
    }
  }

  const eventsTab = tabbar.querySelector('a[href="eventos.html"]');
  if (!eventsTab) {
    return;
  }
  const channelsTab = document.createElement("a");
  channelsTab.href = "canais.html";
  channelsTab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.6L3 21l1.9-5.2A8.5 8.5 0 1 1 21 11.5z"/><path d="M8 11h8M8 15h5"/></svg>Canais';
  eventsTab.after(channelsTab);
  if (currentPage === "canais.html" || currentPage === "canal.html") {
    tabbar.querySelectorAll("a").forEach((tab) => tab.removeAttribute("aria-current"));
    channelsTab.setAttribute("aria-current", "page");
  }

  if (!isParticipant) {
    const manageTab = document.createElement("a");
    manageTab.href = "gerenciar.html";
    manageTab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></svg>Gerenciar';
    tabbar.append(manageTab);
    if (currentPage === "gerenciar.html" || currentPage === "gerenciar-esportes.html" || currentPage === "avaliar-participantes.html" || currentPage === "financeiro-geral.html") {
      tabbar.querySelectorAll("a").forEach((tab) => tab.removeAttribute("aria-current"));
      manageTab.setAttribute("aria-current", "page");
    }
  }
});

document.querySelectorAll("[data-organizer-only]").forEach((control) => {
  control.hidden = isParticipant;
});

document.querySelectorAll("[data-dashboard-stats]").forEach((stats) => {
  stats.dataset.role = isParticipant ? "participante" : "organizador";
});

document.querySelectorAll("[data-organizer-self]").forEach((label) => {
  label.hidden = isParticipant;
});
document.querySelectorAll("[data-participant-self]").forEach((label) => {
  label.hidden = !isParticipant;
});
document.querySelectorAll("[data-organizer-actions]").forEach((actions) => {
  actions.hidden = isParticipant;
});
document.querySelectorAll("[data-participant-hide]").forEach((element) => {
  element.hidden = isParticipant;
});

document.querySelectorAll("[data-close-event]").forEach((button) => {
  const eventId = button.dataset.closeEvent;
  if (closedEventIds.includes(eventId)) {
    button.hidden = true;
  }
  button.addEventListener("click", () => {
    const closedIds = JSON.parse(localStorage.getItem(closedEventStorageKey) || '["volei-10-dez"]');
    if (!closedIds.includes(eventId)) {
      closedIds.push(eventId);
      localStorage.setItem(closedEventStorageKey, JSON.stringify(closedIds));
    }
    window.location.href = `evento-encerrado.html?evento=${encodeURIComponent(eventId)}`;
  });
});

function renderParticipantMembership() {
  document.querySelectorAll("[data-membership-event]").forEach((row) => {
    row.hidden = !participantEventIds.includes(row.dataset.membershipEvent);
  });
  document.querySelectorAll("[data-participant-event-actions]").forEach((actions) => {
    const eventId = actions.dataset.eventId || currentEventId;
    const isMember = participantEventIds.includes(eventId);
    actions.hidden = !isParticipant;
    actions.querySelector("[data-join-event]").hidden = isMember;
    actions.querySelector("[data-leave-event]").hidden = !isMember;
    actions.querySelector("[data-pay-participation]").hidden = !isMember;
  });
  document.querySelectorAll("[data-invited-guest-section], [data-invitation-controls]").forEach((section) => {
    section.hidden = !isParticipant || !participantEventIds.includes(section.dataset.eventId);
  });
  document.querySelectorAll("[data-event-participation]").forEach((indicator) => {
    indicator.hidden = !isParticipant || !participantEventIds.includes(indicator.dataset.eventParticipation);
  });
  document.querySelectorAll("[data-event-count]").forEach((element) => {
    const isMember = participantEventIds.includes(element.dataset.eventCount);
    const wasMember = element.dataset.baseJoined === "true";
    const count = Number(element.dataset.baseCount) + Number(isMember) - Number(wasMember);
    element.textContent = `${count} na lista`;
  });
  document.querySelectorAll("[data-event-enrollment-count]").forEach((element) => {
    const isMember = participantEventIds.includes(element.dataset.eventEnrollmentCount);
    const wasMember = element.dataset.baseJoined === "true";
    element.textContent = Number(element.dataset.baseCount) + Number(isMember) - Number(wasMember);
  });
  document.querySelectorAll("[data-event-spots], [data-detail-spots]").forEach((element) => {
    const eventId = element.dataset.eventSpots || element.dataset.detailSpots;
    const isMember = participantEventIds.includes(eventId);
    const wasMember = element.dataset.baseJoined === "true";
    const count = Number(element.dataset.baseCount) + Number(isMember) - Number(wasMember);
    const spots = Number(element.dataset.capacity) - count;
    element.textContent = `${spots} ${spots === 1 ? "vaga livre" : "vagas livres"}`;
  });
}

function changeParticipantEvent(button, shouldParticipate) {
  if (!isParticipant) {
    return;
  }
  const actions = button.closest("[data-participant-event-actions]");
  const eventId = actions.dataset.eventId || currentEventId;
  participantEventIds = shouldParticipate
    ? [...new Set([...participantEventIds, eventId])]
    : participantEventIds.filter((id) => id !== eventId);
  localStorage.setItem(participantEventsKey, JSON.stringify(participantEventIds));
  renderParticipantMembership();

  const status = actions.parentElement.querySelector("[data-participant-event-status]");
  status.hidden = false;
  status.textContent = shouldParticipate
    ? "Você está participando deste evento."
    : "Você saiu deste evento.";
}

document.querySelectorAll("[data-join-event]").forEach((button) => {
  button.addEventListener("click", () => changeParticipantEvent(button, true));
});
document.querySelectorAll("[data-leave-event]").forEach((button) => {
  button.addEventListener("click", () => changeParticipantEvent(button, false));
});
renderParticipantMembership();

const participationPaymentButtons = document.querySelectorAll("[data-pay-participation]");
if (participationPaymentButtons.length > 0) {
  const paymentDialog = document.createElement("dialog");
  paymentDialog.className = "delete-dialog pix-payment-dialog";
  paymentDialog.setAttribute("aria-labelledby", "participation-payment-title");
  paymentDialog.setAttribute("aria-describedby", "participation-payment-description");

  const title = document.createElement("h2");
  title.id = "participation-payment-title";
  title.textContent = "Pagamento da participação";
  const description = document.createElement("p");
  description.id = "participation-payment-description";
  description.textContent = "Chave Pix aleatória.";
  const key = document.createElement("p");
  key.className = "pix-demo-key";
  key.textContent = "pix-exemplo@exemplo.invalid";
  const actions = document.createElement("div");
  actions.className = "actions dialog-actions";
  const closeButton = document.createElement("button");
  closeButton.className = "btn";
  closeButton.type = "button";
  closeButton.textContent = "Fechar";
  closeButton.addEventListener("click", () => paymentDialog.close());
  actions.append(closeButton);
  paymentDialog.append(title, description, key, actions);
  document.body.append(paymentDialog);

  participationPaymentButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!paymentDialog.open) {
        paymentDialog.showModal();
      }
    });
  });
}

const recurringEventConfigsStorageKey = "configuracoes-recorrencia-eventos";
const recurringEventConfigs = JSON.parse(localStorage.getItem(recurringEventConfigsStorageKey) || "{}");
document.querySelectorAll("[data-event-recurring]").forEach((settings) => {
  const eventId = settings.dataset.eventRecurring || currentEventId;
  const recurringToggle = settings.querySelector("[data-recurring-toggle]");
  const memberPanel = settings.querySelector("[data-monthly-member-panel]");
  const memberOptions = settings.querySelector("[data-monthly-member-options]");
  const emptyMembers = settings.querySelector("[data-monthly-member-empty]");
  const memberForm = settings.querySelector("[data-monthly-member-form]");
  const status = settings.querySelector("[data-recurring-status]");
  const savedConfig = recurringEventConfigs[eventId] || {};
  const selectedMembers = Array.isArray(savedConfig.mensalistas) ? savedConfig.mensalistas : [];

  recurringToggle.checked = savedConfig.recorrente === true;
  memberPanel.hidden = !recurringToggle.checked;
  emptyMembers.hidden = registeredParticipants.length > 0;
  registeredParticipants.forEach((participantName) => {
    const label = document.createElement("label");
    label.className = "monthly-member-option";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "mensalistas";
    checkbox.value = participantName;
    checkbox.checked = selectedMembers.includes(participantName);
    label.append(checkbox, document.createTextNode(participantName));
    memberOptions.append(label);
  });

  recurringToggle.addEventListener("change", () => {
    recurringEventConfigs[eventId] = {
      ...recurringEventConfigs[eventId],
      recorrente: recurringToggle.checked,
      mensalistas: selectedMembers,
    };
    localStorage.setItem(recurringEventConfigsStorageKey, JSON.stringify(recurringEventConfigs));
    memberPanel.hidden = !recurringToggle.checked;
    status.textContent = recurringToggle.checked
      ? "Evento marcado como recorrente."
      : "Recorrência desativada.";
  });

  memberForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const monthlyMembers = new FormData(memberForm).getAll("mensalistas");
    recurringEventConfigs[eventId] = {
      ...recurringEventConfigs[eventId],
      recorrente: recurringToggle.checked,
      mensalistas: monthlyMembers,
    };
    localStorage.setItem(recurringEventConfigsStorageKey, JSON.stringify(recurringEventConfigs));
    selectedMembers.splice(0, selectedMembers.length, ...monthlyMembers);
    status.textContent = `${monthlyMembers.length} mensalista${monthlyMembers.length === 1 ? "" : "s"} incluído${monthlyMembers.length === 1 ? "" : "s"}.`;
  });
});

function createRandomToken() {
  if (!window.crypto || typeof window.crypto.getRandomValues !== "function") {
    throw new Error("Este navegador não oferece geração segura de chaves aleatórias.");
  }
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function copyFieldValue(field, status) {
  status.hidden = false;
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    field.focus();
    field.select();
    status.textContent = "A cópia automática não está disponível. Copie o texto selecionado manualmente.";
    return;
  }

  try {
    await navigator.clipboard.writeText(field.value);
    status.textContent = "Copiado.";
  } catch (error) {
    console.error("Não foi possível copiar para a área de transferência.", error);
    field.focus();
    field.select();
    status.textContent = "A cópia automática falhou. Copie o texto selecionado manualmente.";
  }
}

document.querySelectorAll("[data-generate-invite]").forEach((button) => {
  button.addEventListener("click", () => {
    const invitation = button.closest("[data-invitation-controls]");
    const result = invitation.querySelector("[data-invite-result]");
    const input = invitation.querySelector("[data-invite-url]");
    const status = invitation.querySelector("[data-invite-status]");

    try {
      const inviteUrl = new URL(window.location.href);
      inviteUrl.searchParams.set("convite", createRandomToken());
      input.value = inviteUrl.toString();
      result.hidden = false;
      status.hidden = true;
      status.textContent = "";
    } catch (error) {
      console.error("Não foi possível gerar o link do convite.", error);
      result.hidden = false;
      status.hidden = false;
      status.textContent = "Não foi possível gerar o link de convite neste navegador.";
    }
  });
});

document.querySelectorAll("[data-copy-invite]").forEach((button) => {
  button.addEventListener("click", () => {
    const result = button.closest("[data-invite-result]");
    copyFieldValue(result.querySelector("[data-invite-url]"), result.querySelector("[data-invite-status]"));
  });
});

document.querySelectorAll("[data-generate-pix]").forEach((button) => {
  button.addEventListener("click", () => {
    const guestSection = button.closest("[data-invited-guest-section]");
    const pixPanel = guestSection.querySelector("[data-pix-panel]");
    const status = pixPanel.querySelector("[data-pix-status]");

    try {
      pixPanel.querySelector("[data-pix-key]").value = `PIX-SIMULADO-${createRandomToken().slice(0, 20).toUpperCase()}`;
      pixPanel.hidden = false;
      status.hidden = true;
      status.textContent = "";
    } catch (error) {
      console.error("Não foi possível gerar a chave Pix simulada.", error);
      pixPanel.hidden = false;
      status.hidden = false;
      status.textContent = "Não foi possível gerar a chave Pix neste navegador.";
    }
  });
});

document.querySelectorAll("[data-copy-pix]").forEach((button) => {
  button.addEventListener("click", () => {
    const pixPanel = button.closest("[data-pix-panel]");
    copyFieldValue(pixPanel.querySelector("[data-pix-key]"), pixPanel.querySelector("[data-pix-status]"));
  });
});

const channelEventNames = {
  "volei-quinta": "Vôlei · 17 dez, 20:00",
  "volei-domingo": "Vôlei · 20 dez, 09:00",
};
const channelEventSummaries = {
  "volei-quinta": "Vôlei · 17/12/2026, 20:00–22:00 · Arena do Lago · 12 vagas · mensalista R$ 25,00 · avulso R$ 35,00",
  "volei-domingo": "Vôlei · 20/12/2026, 09:00–11:00 · Arena do Lago · 12 vagas · mensalista R$ 25,00 · avulso R$ 35,00",
};
const currentChannelMemberId = isParticipant ? "participante" : "organizador";

function getChannelEventNames(channel) {
  const eventNames = channel.eventIds.map((eventId) => channelEventNames[eventId] || eventId);
  return eventNames.length > 0 ? eventNames.join(" · ") : "Nenhum evento vinculado";
}

function getChannelEventSummary(eventIds) {
  if (eventIds.length === 0) {
    return "Este canal não possui eventos vinculados.";
  }
  const summaries = eventIds.map((eventId) => channelEventSummaries[eventId] || eventId);
  return `Resumo do evento: ${summaries.join(" | ")}`;
}

function saveTextChannels() {
  localStorage.setItem(channelStorageKey, JSON.stringify(textChannels));
}

function renderChannelsList() {
  const channelList = document.querySelector("#channels-list");
  if (!channelList) {
    return;
  }

  channelList.replaceChildren();
  textChannels.forEach((channel) => {
    const isMember = channel.members.includes(currentChannelMemberId);
    const item = document.createElement("div");
    item.className = "channel-list-item";
    const card = document.createElement("a");
    card.className = "card channel-card";
    card.href = `canal.html?id=${encodeURIComponent(channel.id)}`;

    const title = document.createElement("h2");
    title.textContent = channel.name;
    const linkedEvents = document.createElement("p");
    linkedEvents.textContent = `Eventos: ${getChannelEventNames(channel)}`;
    const membership = document.createElement("span");
    membership.className = isMember ? "chip" : "chip muted";
    membership.textContent = isMember ? "Participando" : "Disponível para participar";
    card.append(title, linkedEvents, membership);
    item.append(card);

    if (!isParticipant) {
      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-event";
      deleteButton.type = "button";
      deleteButton.dataset.deleteChannel = channel.id;
      deleteButton.setAttribute("aria-label", `Apagar canal ${channel.name}`);
      deleteButton.title = "Apagar canal";
      deleteButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2m3 2-1 14H6L5 6m4 5v6m4-6v6"/></svg>';
      item.append(deleteButton);
    }

    channelList.append(item);
  });
  document.querySelector("#no-channels").hidden = textChannels.length > 0;
}

renderChannelsList();

const channelList = document.querySelector("#channels-list");
const deleteChannelDialog = document.querySelector("#delete-channel-dialog");
if (channelList && deleteChannelDialog) {
  const deleteChannelForm = document.querySelector("#delete-channel-form");
  const deleteChannelName = document.querySelector("#delete-channel-name");
  const cancelChannelDeletion = document.querySelector("#cancel-channel-deletion");
  let channelToDelete = null;

  channelList.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-channel]");
    if (!deleteButton || isParticipant) {
      return;
    }
    channelToDelete = deleteButton.dataset.deleteChannel;
    const channel = textChannels.find((item) => item.id === channelToDelete);
    if (!channel) {
      throw new Error("O canal selecionado para exclusão não foi encontrado.");
    }
    deleteChannelName.textContent = channel.name;
    deleteChannelDialog.showModal();
  });

  cancelChannelDeletion.addEventListener("click", () => deleteChannelDialog.close());
  deleteChannelDialog.addEventListener("close", () => {
    channelToDelete = null;
  });

  deleteChannelForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!channelToDelete) {
      return;
    }
    textChannels = textChannels.filter((channel) => channel.id !== channelToDelete);
    saveTextChannels();
    renderChannelsList();
    deleteChannelDialog.close();
  });
}

const channelDetail = document.querySelector("#channel-detail");
if (channelDetail) {
  const channelId = new URLSearchParams(window.location.search).get("id");
  const channel = textChannels.find((item) => item.id === channelId);
  const notFound = document.querySelector("#channel-not-found");

  if (!channel) {
    notFound.hidden = false;
  } else {
    channelDetail.hidden = false;
    document.querySelector("[data-channel-title]").textContent = channel.name;

    const joinButton = document.querySelector("[data-channel-join]");
    const leaveButton = document.querySelector("[data-channel-leave]");
    const membershipStatus = document.querySelector("#channel-membership-status");
    const messageForm = document.querySelector("#channel-message-form");
    const messageList = document.querySelector("#channel-messages");
    const noMessages = document.querySelector("#no-channel-messages");
    const messageStatus = document.querySelector("#channel-message-status");
    const linkedEvents = document.querySelector("#channel-linked-events");
    const linkEventForm = document.querySelector("#channel-link-event-form");
    const linkEventOptions = document.querySelector("#channel-link-event-options");
    const linkEventStatus = document.querySelector("#channel-link-event-status");
    const linkEventSubmit = document.querySelector("#channel-link-event-submit");

    const updateChannelSystemSummary = () => {
      const systemSummary = channel.messages.find((message) => message.type === "system");
      if (systemSummary) {
        systemSummary.text = getChannelEventSummary(channel.eventIds);
      } else {
        channel.messages.unshift({
          type: "system",
          author: "Sistema",
          text: getChannelEventSummary(channel.eventIds),
        });
      }
    };

    const renderChannelMessages = () => {
      messageList.replaceChildren();
      channel.messages.forEach((message) => {
        const messageCard = document.createElement("article");
        messageCard.className = message.type === "system" ? "channel-message system" : "channel-message";
        const author = document.createElement("strong");
        author.textContent = message.authorId === "participant"
          ? participantProfile.nome
          : message.authorId === "organizador"
            ? "Ledo Machado"
            : message.author;
        const content = document.createElement("p");
        content.textContent = message.text;
        messageCard.append(author, content);
        messageList.append(messageCard);
      });
      messageList.scrollTop = messageList.scrollHeight;
      noMessages.hidden = channel.messages.length > 0;
    };

    const renderLinkedChannelEvents = () => {
      linkedEvents.replaceChildren();
      if (channel.eventIds.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "channel-linked-events-empty";
        emptyMessage.textContent = "Nenhum evento vinculado.";
        linkedEvents.append(emptyMessage);
        return;
      }

      channel.eventIds.forEach((eventId) => {
        const row = document.createElement("div");
        row.className = "channel-linked-event";
        const eventName = document.createElement("span");
        eventName.textContent = channelEventNames[eventId] || eventId;
        row.append(eventName);

        if (!isParticipant) {
          const unlinkButton = document.createElement("button");
          unlinkButton.className = "btn ghost small";
          unlinkButton.type = "button";
          unlinkButton.textContent = "Desvincular";
          unlinkButton.setAttribute("aria-label", `Desvincular ${eventName.textContent}`);
          unlinkButton.addEventListener("click", () => {
            channel.eventIds = channel.eventIds.filter((linkedEventId) => linkedEventId !== eventId);
            updateChannelSystemSummary();
            saveTextChannels();
            renderLinkedChannelEvents();
            renderAvailableChannelEvents();
            renderChannelMessages();
            linkEventStatus.textContent = `${eventName.textContent} desvinculado do canal.`;
          });
          row.append(unlinkButton);
        }

        linkedEvents.append(row);
      });
    };

    const renderAvailableChannelEvents = () => {
      linkEventOptions.replaceChildren();
      const availableEventIds = Object.keys(channelEventNames)
        .filter((eventId) => !channel.eventIds.includes(eventId));
      linkEventSubmit.hidden = availableEventIds.length === 0;

      if (availableEventIds.length === 0) {
        const message = document.createElement("p");
        message.textContent = "Todos os eventos disponíveis já estão vinculados.";
        linkEventOptions.append(message);
        return;
      }

      availableEventIds.forEach((eventId) => {
        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "eventIds";
        checkbox.value = eventId;
        label.append(checkbox, document.createTextNode(` ${channelEventNames[eventId]}`));
        linkEventOptions.append(label);
      });
    };

    const renderChannelMembership = (statusText) => {
      const isMember = channel.members.includes(currentChannelMemberId);
      joinButton.hidden = isMember;
      leaveButton.hidden = !isMember;
      messageForm.hidden = !isMember;
      membershipStatus.textContent = statusText || "";
    };

    linkEventForm.addEventListener("change", () => {
      linkEventStatus.textContent = "";
    });

    linkEventForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const selectedEventIds = new FormData(linkEventForm).getAll("eventIds")
        .filter((eventId) => !channel.eventIds.includes(eventId));

      if (selectedEventIds.length === 0) {
        linkEventStatus.textContent = "Selecione ao menos um evento para vincular.";
        return;
      }

      channel.eventIds.push(...selectedEventIds);
      updateChannelSystemSummary();
      saveTextChannels();
      renderLinkedChannelEvents();
      renderAvailableChannelEvents();
      renderChannelMessages();
      linkEventStatus.textContent = "Evento(s) vinculado(s) ao canal.";
    });

    joinButton.addEventListener("click", () => {
      if (!channel.members.includes(currentChannelMemberId)) {
        channel.members.push(currentChannelMemberId);
        saveTextChannels();
      }
      renderChannelMembership("Você está participando deste canal.");
      renderChannelsList();
    });

    leaveButton.addEventListener("click", () => {
      channel.members = channel.members.filter((member) => member !== currentChannelMemberId);
      saveTextChannels();
      renderChannelMembership("Você saiu deste canal.");
      renderChannelsList();
    });

    messageForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!channel.members.includes(currentChannelMemberId)) {
        messageStatus.textContent = "Participe do canal para enviar mensagens.";
        return;
      }
      const message = messageForm.elements.mensagem.value.trim();
      if (!message) {
        messageForm.elements.mensagem.focus();
        return;
      }

      channel.messages.push({
        authorId: currentChannelMemberId,
        text: message,
      });
      saveTextChannels();
      renderChannelMessages();
      messageForm.reset();
      messageStatus.textContent = "";
    });

    renderChannelMembership("");
    renderLinkedChannelEvents();
    renderChannelMessages();
    renderAvailableChannelEvents();
  }
}

const channelForm = document.querySelector("#channel-form");
if (channelForm) {
  const eventCheckboxes = Array.from(channelForm.querySelectorAll('input[name="eventIds"]'));
  const channelFormStatus = document.querySelector("#channel-form-status");
  const channelNameInput = channelForm.elements.nome;
  channelNameInput.addEventListener("input", () => channelNameInput.setCustomValidity(""));
  eventCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      eventCheckboxes.forEach((option) => option.setCustomValidity(""));
      channelFormStatus.textContent = "";
    });
  });

  channelForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(channelForm);
    const channelName = formData.get("nome").trim();
    const eventIds = formData.getAll("eventIds");
    if (!channelName) {
      channelNameInput.setCustomValidity("Informe um nome para o canal.");
      channelNameInput.reportValidity();
      return;
    }
    if (eventIds.length === 0) {
      eventCheckboxes[0].setCustomValidity("Selecione ao menos um evento para vincular ao canal.");
      eventCheckboxes[0].reportValidity();
      channelFormStatus.textContent = "Selecione ao menos um evento.";
      return;
    }

    const channel = {
      id: `canal-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name: channelName,
      eventIds,
      members: [currentChannelMemberId],
      messages: [
        {
          type: "system",
          author: "Sistema",
          text: getChannelEventSummary(eventIds),
        },
      ],
    };
    textChannels.push(channel);
    saveTextChannels();
    window.location.href = "canais.html";
  });
}

const loginForm = document.querySelector("#login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    localStorage.setItem("perfil", roleSwitch.checked ? "participante" : "organizador");
    window.location.href = "painel.html";
  });
}

const participantProfileForm = document.querySelector("#participant-profile-form");
if (participantProfileForm) {
  participantProfileForm.elements.nome.value = participantProfile.nome;
  participantProfileForm.elements.cpf.value = participantProfile.cpf;
  participantProfileForm.elements.email.value = participantProfile.email;
  participantProfileForm.elements.idade.value = participantProfile.idade;

  participantProfileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(participantProfileForm);
    participantProfile = {
      nome: formData.get("nome").trim(),
      cpf: formData.get("cpf").trim(),
      email: formData.get("email").trim(),
      idade: formData.get("idade"),
    };
    if (!registeredParticipants.includes(participantProfile.nome)) {
      registeredParticipants.push(participantProfile.nome);
      localStorage.setItem(registeredParticipantsStorageKey, JSON.stringify(registeredParticipants));
    }
    localStorage.setItem(participantProfileKey, JSON.stringify(participantProfile));
    updateRole(isParticipant);
    document.querySelector("#profile-status").textContent = "Cadastro salvo.";
  });
}

const participantPasswordForm = document.querySelector("#participant-password-form");
if (participantPasswordForm) {
  const newPassword = participantPasswordForm.elements.novaSenha;
  const confirmPassword = participantPasswordForm.elements.confirmarSenha;
  const passwordStatus = document.querySelector("#password-status");

  confirmPassword.addEventListener("input", () => confirmPassword.setCustomValidity(""));
  participantPasswordForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (newPassword.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity("As senhas não coincidem.");
      confirmPassword.reportValidity();
      return;
    }

    passwordStatus.textContent = "A troca de senha precisa ser efetivada pelo serviço de autenticação.";
    participantPasswordForm.reset();
  });
}

const financeTabs = document.querySelectorAll(".management-tabs [role='tab']");
if (financeTabs.length) {
  financeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      financeTabs.forEach((item) => {
        const selected = item === tab;
        item.setAttribute("aria-selected", String(selected));
        item.tabIndex = selected ? 0 : -1;
        document.getElementById(item.getAttribute("aria-controls")).hidden = !selected;
      });
    });

    tab.addEventListener("keydown", (event) => {
      const currentIndex = Array.from(financeTabs).indexOf(tab);
      let nextIndex;
      if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % financeTabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + financeTabs.length) % financeTabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = financeTabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      financeTabs[nextIndex].focus();
      financeTabs[nextIndex].click();
    });
  });
}

const financialEvents = document.querySelectorAll("[data-financial-event]");
if (financialEvents.length) {
  const deletions = JSON.parse(localStorage.getItem("event-deletions") || "[]");
  financialEvents.forEach((financialEvent) => {
    if (deletions.some((deletion) => deletion.id === financialEvent.dataset.eventId)) {
      financialEvent.closest(".section").remove();
    }
  });

  const activeFinancialEvents = document.querySelectorAll("[data-financial-event]");
  const noFinancialEvents = document.querySelector("#no-financial-events");
  noFinancialEvents.hidden = activeFinancialEvents.length > 0;
  ["received", "receivable", "payable"].forEach((totalName) => {
    const total = Array.from(activeFinancialEvents).reduce(
      (sum, financialEvent) => sum + Number(financialEvent.dataset[totalName]),
      0,
    );
    document.querySelector(`[data-finance-total="${totalName}"]`).textContent = new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(total / 100);
  });
}

const financeSettingsForm = document.querySelector("#finance-settings-form");
if (financeSettingsForm) {
  const financeSettingsKey = "configuracoes-financeiras";
  const storedFinanceSettings = localStorage.getItem(financeSettingsKey);
  const demoToken = "DEMO_TOKEN_NAO_VALIDO";
  const financeSettings = storedFinanceSettings
    ? JSON.parse(storedFinanceSettings)
    : {
        nome: "Ledo Machado",
        cpf: "000.000.000-00",
        dataNascimento: "1985-05-10",
        chavePix: "ledo.machado@exemplo.com",
        tokenAcesso: demoToken,
      };
  const financeTokenInput = financeSettingsForm.elements.tokenAcesso;
  const financeTokenHint = document.querySelector("#finance-token-hint");
  const financeSettingsStatus = document.querySelector("#finance-settings-status");

  if (!storedFinanceSettings) {
    localStorage.setItem(financeSettingsKey, JSON.stringify(financeSettings));
  }
  ["nome", "cpf", "dataNascimento", "chavePix"].forEach((field) => {
    financeSettingsForm.elements[field].value = financeSettings[field] || "";
  });
  if (financeSettings.tokenAcesso) {
    financeTokenInput.required = false;
    financeTokenHint.textContent = financeSettings.tokenAcesso === demoToken
      ? "Token fictício de demonstração, não válido para conexão."
      : "Já existe um token salvo. Preencha este campo apenas para substituí-lo.";
    if (financeSettings.tokenAcesso === demoToken) {
      financeTokenInput.value = demoToken;
    }
  }

  financeSettingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(financeSettingsForm);
    const settingsToSave = {
      nome: formData.get("nome").trim(),
      cpf: formData.get("cpf").trim(),
      dataNascimento: formData.get("dataNascimento"),
      chavePix: formData.get("chavePix").trim(),
      tokenAcesso: financeTokenInput.value || financeSettings.tokenAcesso || "",
    };
    localStorage.setItem(financeSettingsKey, JSON.stringify(settingsToSave));
    financeSettings.tokenAcesso = settingsToSave.tokenAcesso;
    financeTokenInput.value = "";
    financeTokenInput.required = false;
    financeTokenHint.textContent = "Token salvo. Preencha este campo apenas para substituí-lo.";
    financeSettingsStatus.textContent = "Configurações financeiras salvas neste navegador.";
  });
}

const upcomingEvents = document.querySelector("#upcoming-events");
const deleteDialog = document.querySelector("#delete-event-dialog");

if (upcomingEvents && deleteDialog) {
  const deleteForm = document.querySelector("#delete-event-form");
  const deleteEventName = document.querySelector("#delete-dialog-event");
  const refundCheckbox = document.querySelector("#refund-charged-values");
  const cancelDeletion = document.querySelector("#cancel-event-deletion");
  const deleteStatus = document.querySelector("#event-delete-status");
  const noUpcomingEvents = document.querySelector("#no-upcoming-events");
  let eventToDelete = null;

  const updateEmptyState = () => {
    noUpcomingEvents.hidden = upcomingEvents.querySelector("[data-event-id]") !== null;
  };
  const existingEventIds = new Set(
    Array.from(upcomingEvents.querySelectorAll("[data-event-id]"), (eventCard) => eventCard.dataset.eventId),
  );
  const createdEvents = JSON.parse(localStorage.getItem("eventos-criados") || "[]");
  createdEvents.forEach((createdEvent) => {
    if (!createdEvent || !createdEvent.id || existingEventIds.has(createdEvent.id)) {
      return;
    }

    const dateParts = (createdEvent.data || "").split("-");
    const eventDate = dateParts.length === 3 ? new Date(`${createdEvent.data}T12:00:00`) : null;
    const weekday = eventDate && !Number.isNaN(eventDate.getTime())
      ? new Intl.DateTimeFormat("pt-BR", { weekday: "short" }).format(eventDate).replace(".", "").toUpperCase()
      : "NOVO";
    const displayDate = dateParts.length === 3
      ? `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`
      : "Data não informada";
    const eventName = `${createdEvent.esporte || "Esporte não informado"} · ${createdEvent.horario || "Horário não informado"}`;
    const eventCard = document.createElement("article");
    eventCard.className = "event-card deletable-event";
    eventCard.dataset.eventId = createdEvent.id;

    const eventContent = document.createElement("a");
    eventContent.className = "event-content";
    eventContent.href = `evento-criado.html?evento=${encodeURIComponent(createdEvent.id)}`;

    const miniDate = document.createElement("span");
    miniDate.className = "mini-date";
    miniDate.setAttribute("aria-hidden", "true");
    const weekdayLabel = document.createElement("span");
    weekdayLabel.textContent = weekday;
    const dayLabel = document.createElement("strong");
    dayLabel.textContent = dateParts.length === 3 ? dateParts[2] : "—";
    miniDate.append(weekdayLabel, dayLabel);

    const details = document.createElement("span");
    const heading = document.createElement("h3");
    heading.textContent = eventName;
    const location = document.createElement("p");
    location.textContent = createdEvent.local || "Local não informado";
    const summary = document.createElement("p");
    const capacity = createdEvent.vagas ? `${createdEvent.vagas} vagas` : "Vagas não informadas";
    summary.textContent = `${displayDate} · ${capacity}`;
    details.append(heading, location, summary);

    const side = document.createElement("span");
    side.className = "side";
    const status = document.createElement("span");
    status.className = "chip";
    status.textContent = "Novo evento";
    side.append(status);
    eventContent.append(miniDate, details, side);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-event";
    deleteButton.type = "button";
    deleteButton.dataset.deleteEvent = "";
    deleteButton.setAttribute("data-organizer-only", "");
    deleteButton.hidden = isParticipant;
    deleteButton.setAttribute("aria-label", `Excluir evento ${eventName}`);
    deleteButton.title = "Excluir evento";
    deleteButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/></svg>';
    eventCard.append(eventContent, deleteButton);
    upcomingEvents.append(eventCard);
    existingEventIds.add(createdEvent.id);
  });

  const deletions = JSON.parse(localStorage.getItem("event-deletions") || "[]");
  const closedIds = JSON.parse(localStorage.getItem(closedEventStorageKey) || '["volei-10-dez"]');

  deletions.forEach((deletion) => {
    const eventCard = upcomingEvents.querySelector(`[data-event-id="${deletion.id}"]`);
    if (eventCard) {
      eventCard.remove();
    }
  });

  const closedEventList = document.querySelector("#closed-event-list");
  closedIds.forEach((eventId) => {
    const eventCard = upcomingEvents.querySelector(`[data-event-id="${eventId}"]`);
    if (!eventCard || !closedEventList) {
      return;
    }
    const eventContent = eventCard.querySelector(".event-content");
    const eventName = eventCard.querySelector("h3").textContent;
    eventContent.href = `evento-encerrado.html?evento=${encodeURIComponent(eventId)}`;
    eventContent.querySelector(".side").innerHTML = '<span class="chip">Encerrado</span>';
    eventCard.querySelector("[data-delete-event]").remove();
    eventCard.classList.remove("deletable-event");
    closedEventList.append(eventCard);
  });
  updateEmptyState();

  const participantEventGroups = document.querySelector("#participant-event-groups");
  if (isParticipant && participantEventGroups) {
    upcomingEvents.hidden = true;
    document.querySelector("[data-organizer-events-heading]").hidden = true;
    participantEventGroups.hidden = false;
    const participatingEvents = document.querySelector("#participating-events-list");
    const availableEvents = document.querySelector("#available-events-list");
    Array.from(upcomingEvents.querySelectorAll(".deletable-event")).forEach((eventCard) => {
      const eventList = participantEventIds.includes(eventCard.dataset.eventId)
        ? participatingEvents
        : availableEvents;
      eventList.append(eventCard);
    });
    document.querySelector("#no-participating-events").hidden = participatingEvents.children.length > 0;
    document.querySelector("#no-available-events").hidden = availableEvents.children.length > 0;
  }

  upcomingEvents.addEventListener("click", (event) => {
    if (isParticipant) {
      return;
    }
    const deleteButton = event.target.closest("[data-delete-event]");
    if (!deleteButton) {
      return;
    }

    const eventCard = deleteButton.closest("[data-event-id]");
    eventToDelete = {
      id: eventCard.dataset.eventId,
      card: eventCard,
    };
    deleteEventName.textContent = eventCard.querySelector("h3").textContent;
    refundCheckbox.checked = false;
    deleteDialog.showModal();
  });

  cancelDeletion.addEventListener("click", () => deleteDialog.close());
  deleteDialog.addEventListener("close", () => {
    eventToDelete = null;
    refundCheckbox.checked = false;
  });

  deleteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!eventToDelete) {
      return;
    }

    const savedDeletions = JSON.parse(localStorage.getItem("event-deletions") || "[]");
    const refundRequested = refundCheckbox.checked;
    if (!savedDeletions.some((deletion) => deletion.id === eventToDelete.id)) {
      savedDeletions.push({ id: eventToDelete.id, refundRequested });
      localStorage.setItem("event-deletions", JSON.stringify(savedDeletions));
    }

    eventToDelete.card.remove();
    updateEmptyState();
    deleteStatus.textContent = refundRequested
      ? "Evento removido. A opção de devolução dos valores cobrados foi registrada."
      : "Evento removido sem solicitar a devolução dos valores cobrados.";
    deleteDialog.close();
  });
}
