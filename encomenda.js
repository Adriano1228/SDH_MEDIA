const form = document.querySelector("#order-form");
const serviceSelect = document.querySelector("#service");
const serviceFields = [...document.querySelectorAll("[data-service-fields]")];
const budgetSelect = document.querySelector("#budget");
const customBudgetField = document.querySelector("#custom-budget-field");
const customBudgetInput = document.querySelector("#custom-budget");

function updateServiceFields() {
    serviceFields.forEach((fieldset) => {
        const isSelected = fieldset.dataset.serviceFields === serviceSelect.value;
        fieldset.hidden = !isSelected;
        fieldset.disabled = !isSelected;
    });
}

function updateCustomBudgetField() {
    const isCustomBudget = budgetSelect.value === "custom";
    customBudgetField.hidden = !isCustomBudget;
    customBudgetInput.disabled = !isCustomBudget;
    customBudgetInput.required = isCustomBudget;
}

serviceSelect.addEventListener("change", updateServiceFields);
budgetSelect.addEventListener("change", updateCustomBudgetField);

const params = new URLSearchParams(window.location.search);
const requestedService = params.get("servico");

if ([...serviceSelect.options].some((option) => option.value === requestedService)) {
    serviceSelect.value = requestedService;
}

updateServiceFields();
updateCustomBudgetField();

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const serviceLabel = serviceSelect.options[serviceSelect.selectedIndex].text;
    const budget = budgetSelect.value === "custom"
        ? `${customBudgetInput.value} Kz`
        : budgetSelect.options[budgetSelect.selectedIndex].text;
    const activeFields = serviceFields.find((fieldset) => !fieldset.disabled);
    const serviceDetails = activeFields
        ? [...activeFields.querySelectorAll("input, select")]
            .filter((field) => field.value.trim())
            .map((field) => `${field.labels[0].textContent}: ${field.value}`)
        : [];
    const projectDetails = formData.get("project_details").trim();
    const message = [
        "Olá, gostaria de fazer uma encomenda com a SDH Media.",
        `Nome: ${formData.get("client_name").trim()}`,
        `WhatsApp/telefone: ${formData.get("phone").trim()}`,
        `Serviço: ${serviceLabel}`,
        `Orçamento estimado: ${budget}`,
        ...serviceDetails,
        projectDetails ? `Detalhes adicionais: ${projectDetails}` : ""
    ].filter(Boolean).join("\n");

    window.location.assign(`https://wa.me/244939235247?text=${encodeURIComponent(message)}`);
});
