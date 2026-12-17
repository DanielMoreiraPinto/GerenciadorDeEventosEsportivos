const roleSwitch = document.querySelector("#participant-mode");
const roleLabels = document.querySelectorAll("[data-user-role]");
const participantProfileKey = "cadastro-participante";
const defaultParticipantProfile = {
  nome: "Joana Silva",
  cpf: "",
  email: "",
  idade: "",
};
const storedParticipantProfile = localStorage.getItem(participantProfileKey);
let participantProfile = storedParticipantProfile
  ? { ...defaultParticipantProfile, ...JSON.parse(storedParticipantProfile) }
  : { ...defaultParticipantProfile };
const isParticipant = localStorage.getItem("perfil") === "participante";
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
if (isParticipant) {
  const participantRedirects = {
    "novo.html": "perfil.html",
    "novo-evento.html": "eventos.html",
    "novo-esporte.html": "eventos.html",
    "editar-evento.html": "evento.html",
    "editar-domingo.html": "evento-domingo.html",
    "financeiro-baixa-lucas.html": "financeiro.html",
    "financeiro-baixa-rafael.html": "financeiro.html",
    "financeiro-baixa-tiago.html": "financeiro.html",
  };
  if (participantRedirects[currentPage]) {
    window.location.replace(participantRedirects[currentPage]);
  }
} else if (currentPage === "perfil.html") {
  window.location.replace("novo.html");
}

document.querySelectorAll(".tabbar").forEach((tabbar) => {
  tabbar.setAttribute("aria-label", isParticipant ? "Seções do participante" : "Seções do organizador");
  if (!isParticipant) {
    return;
  }

  const personalTab = tabbar.querySelector('a[href="novo.html"]');
  if (personalTab) {
    personalTab.href = "perfil.html";
    personalTab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2z"/></svg>Eu';
  }
});

document.querySelectorAll("[data-organizer-only]").forEach((control) => {
  control.hidden = isParticipant;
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

function renderParticipantMembership() {
  document.querySelectorAll("[data-membership-event]").forEach((row) => {
    row.hidden = !participantEventIds.includes(row.dataset.membershipEvent);
  });
  document.querySelectorAll("[data-participant-event-actions]").forEach((actions) => {
    const isMember = participantEventIds.includes(actions.dataset.eventId);
    actions.hidden = !isParticipant;
    actions.querySelector("[data-join-event]").hidden = isMember;
    actions.querySelector("[data-leave-event]").hidden = !isMember;
    actions.querySelector("[data-pay-participation]").hidden = !isMember;
  });
  document.querySelectorAll("[data-event-count]").forEach((element) => {
    const isMember = participantEventIds.includes(element.dataset.eventCount);
    const wasMember = element.dataset.baseJoined === "true";
    const count = Number(element.dataset.baseCount) + Number(isMember) - Number(wasMember);
    element.textContent = `${count} na lista`;
  });
  document.querySelectorAll("[data-detail-enrollment-count]").forEach((element) => {
    const isMember = participantEventIds.includes(element.dataset.eventId);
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
  const eventId = actions.dataset.eventId;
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
  const deletions = JSON.parse(localStorage.getItem("event-deletions") || "[]");

  deletions.forEach((deletion) => {
    const eventCard = upcomingEvents.querySelector(`[data-event-id="${deletion.id}"]`);
    if (eventCard) {
      eventCard.remove();
    }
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
