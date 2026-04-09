// script.js (fixed Popeyes lunch menu + corrected logic)
// ---------- MENU DATA ----------
// Popeyes lunch items (perfect for sharing at the beach)
const popeyesMenu = [
    { name: "Classic Chicken Sandwich", price: 159 },
    { name: "3pc Chicken (Original) - shareable", price: 199 },
    { name: "Spicy Chicken Tenders (3pcs)", price: 149 },
    { name: "Cajun Fries (large)", price: 79 },
    { name: "Mashed Potato w/ Gravy", price: 59 },
    { name: "Buttermilk Biscuit (2pcs)", price: 35 }
];

// Market snacks - whole pizza boxes (Pizza Haus Naga pricing)
const snacksMenu = [
    { name: "🧇 Caramel Waffle (her favorite!)", price: 85 },
    { name: "🍕 Whole Hawaiian Pizza (Pizza Haus)", price: 140 },
    { name: "🍕 Whole Pepperoni Pizza (Pizza Haus)", price: 140 },
    { name: "🍕 Whole Cheese Pizza (Pizza Haus)", price: 150 },
    { name: "🍪 Chocolate Chip Cookies (3pcs)", price: 65 },
    { name: "🍫 Fudgy Brownie Bites", price: 70 },
    { name: "🥨 Cinnamon Pretzel Bites", price: 60 }
];

const drinksMenu = [
    { name: "Coca-Cola (can)", price: 40 },
    { name: "Sprite (can)", price: 40 },
    { name: "Lemon Iced Tea", price: 45 },
    { name: "Mineral Water 500ml", price: 25 },
    { name: "Mango Juice Drink", price: 50 }
];

// Fixed expenses provided by user
const fixedExpenses = [
    { name: "🚌 Legazpi → Naga (bus fare)", price: 360 },
    { name: "🚐 Centro → Van Terminal", price: 24 },
    { name: "🚌 Naga → Tigaon", price: 360 },
    { name: "🏖️ Beach fee (Patitinan)", price: 50 },
    { name: "⛺ Tent rental", price: 150 },
    { name: "🍢 Snacks before riding bus", price: 200 },
    { name: "🛺 Tricycle: terminal → Hong", price: 24 }
];

// helper to render checkboxes
function renderCheckboxGroup(containerId, items, groupName) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    items.forEach((item) => {
        const label = document.createElement('label');
        label.className = 'checkbox-item';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.value = item.name;
        cb.setAttribute('data-price', item.price);
        cb.setAttribute('data-group', groupName);
        cb.classList.add(`${groupName}-cb`);
        const span = document.createElement('span');
        span.innerHTML = `${item.name} <span class="price-tag">₱${item.price}</span>`;
        label.appendChild(cb);
        label.appendChild(span);
        container.appendChild(label);
    });
}

// get selected items from a group (by class)
function getSelectedItems(groupClass) {
    const checkboxes = document.querySelectorAll(`.${groupClass}`);
    const selected = [];
    checkboxes.forEach(cb => {
        if (cb.checked) {
            const name = cb.value;
            const price = parseInt(cb.getAttribute('data-price'), 10);
            selected.push({ name, price });
        }
    });
    return selected;
}

// reset all checkboxes and date default
function resetAllSelections() {
    const allCheckboxes = document.querySelectorAll('.checkbox-item input[type="checkbox"]');
    allCheckboxes.forEach(cb => cb.checked = false);
    // set default date: May 3 checked
    const dateRadios = document.querySelectorAll('input[name="tripDate"]');
    dateRadios.forEach(radio => {
        if (radio.value === 'May 3') radio.checked = true;
        else radio.checked = false;
    });
    // show placeholder again and hide download button
    const receiptDiv = document.getElementById('receiptCard');
    receiptDiv.innerHTML = `<div class="receipt-placeholder">
                                <i class="fas fa-cloud-sun"></i>
                                <p>choices cleared! select lunch, snacks & drinks — then generate receipt 🌊</p>
                            </div>`;
    const downloadBtn = document.getElementById('downloadReceiptBtn');
    if (downloadBtn) downloadBtn.style.display = 'none';
}

// format list HTML
function formatItemsList(items) {
    if (!items.length) return '<li><span>— none selected —</span><span>₱0</span></li>';
    return items.map(item => `<li><span>${item.name}</span><span>₱${item.price}</span></li>`).join('');
}

// format fixed expenses list
function formatFixedExpenses() {
    return fixedExpenses.map(exp => `<li><span>${exp.name}</span><span>₱${exp.price}</span></li>`).join('');
}

// generate full receipt + itinerary
function generateReceipt() {
    // get selected date
    let selectedDate = 'May 3';
    const dateRadio = document.querySelector('input[name="tripDate"]:checked');
    if (dateRadio) selectedDate = dateRadio.value;

    // get selected items
    const selectedPopeyes = getSelectedItems('popeyes-cb');
    const selectedSnacks = getSelectedItems('snacks-cb');
    const selectedDrinks = getSelectedItems('drinks-cb');

    // food totals
    const popSubtotal = selectedPopeyes.reduce((sum, i) => sum + i.price, 0);
    const snackSubtotal = selectedSnacks.reduce((sum, i) => sum + i.price, 0);
    const drinkSubtotal = selectedDrinks.reduce((sum, i) => sum + i.price, 0);
    const foodTotal = popSubtotal + snackSubtotal + drinkSubtotal;
    
    // fixed expenses total
    const fixedTotal = fixedExpenses.reduce((sum, exp) => sum + exp.price, 0);
    const grandTotal = foodTotal + fixedTotal;

    // Build receipt HTML
    const receiptHTML = `
        <div class="receipt-content" id="receiptToDownload">
            <div class="receipt-header">
                <h2>🏝️ our first summer together</h2>
                <div class="receipt-date"><i class="far fa-calendar-check"></i> ${selectedDate} · patitinan beach</div>
            </div>
            
            <!-- Food & drinks (choices) -->
            <div class="receipt-section">
                <h4><i class="fas fa-hamburger"></i> Popeyes lunch (day of trip · 9am)</h4>
                <ul class="item-list">
                    ${formatItemsList(selectedPopeyes)}
                </ul>
                <div class="total-row">Subtotal: ₱${popSubtotal}</div>
            </div>
            <div class="receipt-section">
                <h4><i class="fas fa-cookie-bite"></i> Market snacks (bought day before)</h4>
                <ul class="item-list">
                    ${formatItemsList(selectedSnacks)}
                </ul>
                <div class="total-row">Subtotal: ₱${snackSubtotal}</div>
            </div>
            <div class="receipt-section">
                <h4><i class="fas fa-glass-cheers"></i> Market drinks (day before)</h4>
                <ul class="item-list">
                    ${formatItemsList(selectedDrinks)}
                </ul>
                <div class="total-row">Subtotal: ₱${drinkSubtotal}</div>
            </div>
            
            <!-- Fixed travel & beach expenses -->
            <div class="receipt-section">
                <h4><i class="fas fa-bus"></i> Travel & Beach Expenses (fixed)</h4>
                <ul class="item-list">
                    ${formatFixedExpenses()}
                </ul>
                <div class="total-row">Subtotal: ₱${fixedTotal}</div>
            </div>
            
            <div class="divider"></div>
            <div class="total-row" style="font-size:1.2rem;">💸 TOTAL TRIP BUDGET: ₱${grandTotal}</div>
            
            <div class="itinerary-text">
                <i class="fas fa-sun"></i> <strong>• our patitinan beach timeline •</strong><br>
                ⏰ 9:00 AM – Buy Popeyes lunch (selected items above) then proceed to terminal.<br>
                🚌 9:30 AM – Depart from Naga City terminal → 1h30m journey to Patitinan Beach.<br>
                🛺 Pick-up service from Tigaon to Patitinan (arranged).<br>
                🚶‍♀️ 1.5km walk from entrance → setup tent, settle in.<br>
                📸 Swim & endless photos — nonstop pictures of Angela!<br>
                🕞 3:30 PM – Leave beach, find vehicle to centro. Quick stop to eat because we’ll be hungry!<br>
                🚏 5:00 PM – Arrive at bus terminal → ride home.<br>
                🌙 6:30–7:00 PM – Arrive Naga (depends traffic). <br>
                ❤️ Finally, escort Angela safely to jeepney terminal.  
                <div style="margin-top: 8px;"><i class="fas fa-camera-retro"></i> "I'll take a photo of you as much as i can" memory overload for us!</div>
            </div>
            <div class="heart-note">
                <i class="fas fa-heart" style="color:#e48f3b;"></i> i love you so much, angela
            </div>
            <div style="font-size: 0.7rem; text-align: center; margin-top: 12px;">UNLI PICS FOR YOU</div>
        </div>
    `;

    const receiptContainer = document.getElementById('receiptCard');
    receiptContainer.innerHTML = receiptHTML;
    
    // show download button
    const downloadBtn = document.getElementById('downloadReceiptBtn');
    if (downloadBtn) downloadBtn.style.display = 'flex';
}

// download receipt as image using html2canvas
async function downloadReceiptAsImage() {
    const receiptElement = document.getElementById('receiptToDownload');
    if (!receiptElement) {
        alert("Please generate a receipt first before downloading.");
        return;
    }
    
    // temporary style improvements for capture
    const originalOverflow = receiptElement.style.overflow;
    receiptElement.style.overflow = 'visible';
    
    try {
        const canvas = await html2canvas(receiptElement, {
            scale: 2,
            backgroundColor: '#fffef7',
            logging: false,
            useCORS: false
        });
        const image = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        const selectedDate = document.querySelector('input[name="tripDate"]:checked')?.value || 'summer';
        link.download = `patitinan_receipt_${selectedDate}.png`;
        link.href = image;
        link.click();
    } catch (error) {
        console.error('Error generating image:', error);
        alert('Could not generate image. Please try again.');
    } finally {
        receiptElement.style.overflow = originalOverflow;
    }
}

// initialize UI: render all dynamic checkboxes
function initUI() {
    renderCheckboxGroup('popeyesContainer', popeyesMenu, 'popeyes');
    renderCheckboxGroup('snacksContainer', snacksMenu, 'snacks');
    renderCheckboxGroup('drinksContainer', drinksMenu, 'drinks');

    // attach classes to each generated checkbox for easy selection queries
    document.querySelectorAll('#popeyesContainer .checkbox-item input').forEach(cb => cb.classList.add('popeyes-cb'));
    document.querySelectorAll('#snacksContainer .checkbox-item input').forEach(cb => cb.classList.add('snacks-cb'));
    document.querySelectorAll('#drinksContainer .checkbox-item input').forEach(cb => cb.classList.add('drinks-cb'));
    
    // event listeners
    const generateBtn = document.getElementById('generateReceiptBtn');
    const resetBtn = document.getElementById('resetSelectionsBtn');
    const downloadBtn = document.getElementById('downloadReceiptBtn');
    
    generateBtn.addEventListener('click', generateReceipt);
    resetBtn.addEventListener('click', resetAllSelections);
    if (downloadBtn) downloadBtn.addEventListener('click', downloadReceiptAsImage);
}

// on load
window.addEventListener('DOMContentLoaded', initUI);
