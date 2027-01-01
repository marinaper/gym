
// Step 1: Create Member Object

const member = {
    name: "",
    age: 0,
    plan: "",
    hasSubscription: false
};


// Step 2: Get Member Information

member.name = prompt("Enter your name");

member.age = Number(prompt("Enter your age"));

member.plan = prompt("Enter your plan (سنوي / شهري / يومي)");

let answer = prompt("Do you have a subscription? (yes / no)");

member.hasSubscription = answer === "yes";


// Step 3: Check Gym Access using &&

let access;

if (member.age >= 18 && member.hasSubscription) {
    access = "Allowed";
} else {
    access = "Denied";
}


// Step 4: Determine Membership Type using ||

let membershipType;

if (member.plan === "شهري" || member.plan === "سنوي") {
    membershipType = "Regular Member";
} else {
    membershipType = "Daily Visitor";
}


// Step 5: Calculate Plan Days using switch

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
        planDays = "خطة غير معروفة";
        break;
}


// Step 6: Check Subscription using !

let message = "";

if (!member.hasSubscription) {
    message = "You must renew your subscription!";
}


// Determine Card Class

let cardClass;

if (access === "Allowed") {
    cardClass = "card allowed";
} else {
    cardClass = "card denied";
}


// Display Member Card using document.write

document.write(`
    <main class="page">
        <section class="gym-card ${cardClass}" aria-label="Gym membership card">
            <div class="card-glow"></div>

            <header class="card-header">
                <div class="brand">
                    <div class="brand-icon" aria-hidden="true">
                        <span></span>
                        <span></span>
                    </div>
                    <div>
                        <p class="brand-name">PULSE</p>
                        <p class="brand-subtitle">FITNESS CLUB</p>
                    </div>
                </div>

                <div class="status-badge">
                    <span class="status-dot"></span>
                    ${access === "Allowed" ? "ACTIVE" : "INACTIVE"}
                </div>
            </header>

            <div class="member-row">
                <div class="member-avatar">${member.name ? member.name.trim().charAt(0).toUpperCase() : "M"}</div>
                <div>
                    <p class="member-label">MEMBER</p>
                    <h1>${member.name || "Member"}</h1>
                </div>
            </div>

            <div class="member-details">
                <div class="detail">
                    <span>AGE</span>
                    <strong>${member.age || "-"}</strong>
                </div>
                <div class="detail">
                    <span>MEMBERSHIP</span>
                    <strong>${membershipType}</strong>
                </div>
                <div class="detail">
                    <span>PLAN</span>
                    <strong>${member.plan || "Unknown"}</strong>
                </div>
                <div class="detail">
                    <span>DURATION</span>
                    <strong>${typeof planDays === "number" ? planDays + " days" : planDays}</strong>
                </div>
            </div>

            <footer class="card-footer">
                <p class="access-message">
                    ${access === "Allowed" ? "✓ Access Granted" : "✕ " + (message || "Access denied")}
                </p>
                <div class="member-id">
                    <span>MEMBER ID</span>
                    <strong>#P-${String(member.age).padStart(2, "0")}284</strong>
                </div>
            </footer>
        </section>
    </main>
`);




// 1. AND (&&)
// Expected result: false

console.log(true && false);
// Because one condition is false.


// 2. OR (||)
// Expected result: true

console.log(true || false);
// Because one condition is true.


// 3. NOT (!)
// Expected result: false

console.log(!true);
// Because ! reverses the boolean value.


// 4. AND with comparison
// Expected result: true

console.log(20 >= 18 && "yes" === "yes");
// Because both conditions are true.


// 5. Switch with default

let testPlan = "weekly";

switch (testPlan) {

    case "سنوي":
        console.log("365 days");
        break;

    case "شهري":
        console.log("30 days");
        break;

    case "يومي":
        console.log("1 day");
        break;

    default:
        console.log("Unknown plan");
        break;
}


// 6. Switch without break

let testNumber = 1;

switch (testNumber) {

    case 1:
        console.log("One");

    case 2:
        console.log("Two");
        break;

    case 3:
        console.log("Three");
        break;

    default:
        console.log("Unknown number");
}
