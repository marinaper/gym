const member = {
  name: " ",
  age: 0,
  plan: "",
  hasSubscription: false,
};

member.name = prompt("Enter your name") || "Member";
member.age = Number(prompt("Enter your age")) || 0;
member.plan = prompt("Enter your plan (سنوي / شهري / يومي)") || "";
let answer = prompt("Do you have a subscription? (yes / no)") || "";
member.hasSubscription = answer.trim().toLowerCase() === "yes";
console.log(member);

let access;

if (member.age >= 18 && member.hasSubscription) {
  access = "Allowed";
} else {
  access = "Denied";
}

let membershipType;
if (member.plan === "شهري" || member.plan === "سنوي") {
  membershipType = "regular member";
} else {
  membershipType = "daily member";
}
let planDays;
switch (member.plan) {
  case "سنوي":
    planDays = 365;
    break;

  case "شهري":
    planDays = 30;
    break;

  case "يومي":
    planDays = 1;
    break;

  default:
    planDays = "خطه غير معروفه";
    break;
}

let cardClass;

if (access === "Allowed") {
    cardClass = "card allowed";
} else {
    cardClass = "card denied";
}

let message = "Membership is active";

if (!member.hasSubscription) {
    message = "Renew your subscription";
} else if (member.age < 18) {
    message = "Guardian approval required";
}

const memberInitial = (member.name || "").trim().charAt(0).toUpperCase() || "M";
const planLabel = member.plan || "Unknown";

document.write(`
    <main class="page">
        <section class="card ${access === "Allowed" ? "allowed" : "denied"}" aria-label="Gym membership card">
            <div class="card-top">
                <div class="brand">
                    <div class="brand-mark" aria-hidden="true">
                        <span></span>
                        <span></span>
                    </div>
                    <div>
                        <p class="brand-name">PULSE</p>
                        <p class="brand-tagline">Fitness Club</p>
                    </div>
                </div>
                <div class="status">
                    <span class="status-dot"></span>
                    ${access === "Allowed" ? "Active" : "Inactive"}
                </div>
            </div>

            <div class="member">
                <div class="avatar">${memberInitial}</div>
                <div class="member-info">
                    <p class="eyebrow">Gym Member</p>
                    <h1>${member.name || "Member"}</h1>
                </div>
            </div>

            <div class="details">
                <div class="detail-item">
                    <span>Age</span>
                    <strong>${member.age || "-"}</strong>
                </div>
                <div class="detail-item">
                    <span>Membership</span>
                    <strong>${membershipType}</strong>
                </div>
                <div class="detail-item">
                    <span>Plan</span>
                    <strong>${planLabel}</strong>
                </div>
                <div class="detail-item">
                    <span>Duration</span>
                    <strong>${typeof planDays === "number" ? `${planDays} ${planDays === 1 ? "day" : "days"}` : planDays}</strong>
                </div>
            </div>

            <div class="card-footer">
                <p class="${access === "Allowed" ? "access-ok" : "access-warning"}">
                    ${access === "Allowed" ? "Access granted" : message}
                </p>
                <div class="member-id">
                    <span>MEMBER ID</span>
                    <strong>#P-${String(member.age).padStart(2, "0")}284</strong>
                </div>
            </div>
        </section>
    </main>
`);