
// Function to get silver making charge based on weight and type
function getSilverMakingCharge(weight, itemType) {
    if (itemType === "payal") {
        // Payal (File) making charges
        if (weight >= 20 && weight < 30) {
            return parseFloat(localStorage.getItem("20_30_gm_making")) || 0;
        } else if (weight >= 30 && weight < 50) {
            return parseFloat(localStorage.getItem("30_50_gm_making")) || 0;
        } else if (weight >= 50 && weight < 70) {
            return parseFloat(localStorage.getItem("50_70_gm_making")) || 0;
        } else if (weight >= 70 && weight < 90) {
            return parseFloat(localStorage.getItem("70_90_gm_making")) || 0;
        } else if (weight >= 90) {
            return parseFloat(localStorage.getItem("90_plus_making")) || 0;
        } else {
            return 0; // Below 20 grams - no making charge
        }
    } 
    else if (itemType === "bichhiya_2ps") {
        // 2 Piece Bichhiya
        if (weight >= 2 && weight < 5) {
            return parseFloat(localStorage.getItem("2ps_2_5_gm_making")) || 0;
        } else if (weight >= 5) {
            return parseFloat(localStorage.getItem("2ps_above_5_gm_making")) || 0;
        } else {
            return 0; // Below 2 grams - no making charge
        }
    }
    else if (itemType === "bichhiya_4ps") {
        // 4 Piece Vishaas
        if (weight >= 0 && weight < 10) {
            return parseFloat(localStorage.getItem("4ps_0_10_gm_making")) || 0;
        } else if (weight >= 10) {
            return parseFloat(localStorage.getItem("4ps_above_10_gm_making")) || 0;
        } else {
            return 0;
        }
    }
    else if (itemType === "bichhiya_6ps") {
        // 6 Piece Vishaas
        if (weight >= 10 && weight < 15) {
            return parseFloat(localStorage.getItem("6ps_10_15_gm_making")) || 0;
        } else if (weight >= 15) {
            return parseFloat(localStorage.getItem("6ps_above_15_gm_making")) || 0;
        } else {
            return 0; // Below 10 grams - no making charge
        }
    }
    return 0;
}


// Function to save silver making charges from admin page
function saveSilverSettings() {
    let silverRates = {
        "20_30_gm_making": document.getElementById("20_30_gm_making")?.value,
        "30_50_gm_making": document.getElementById("30_50_gm_making")?.value,
        "50_70_gm_making": document.getElementById("50_70_gm_making")?.value,
        "70_90_gm_making": document.getElementById("70_90_gm_making")?.value,
        "90_plus_making": document.getElementById("90_plus_making")?.value,
        "2ps_2_5_gm_making": document.getElementById("2ps_2_5_gm_making")?.value,
        "2ps_above_5_gm_making": document.getElementById("2ps_above_5_gm_making")?.value,
        "4ps_0_10_gm_making": document.getElementById("4ps_0_10_gm_making")?.value,
        "4ps_above_10_gm_making": document.getElementById("4ps_above_10_gm_making")?.value,
        "6ps_10_15_gm_making": document.getElementById("6ps_10_15_gm_making")?.value,
        "6ps_above_15_gm_making": document.getElementById("6ps_above_15_gm_making")?.value
    };
    
    for (let [key, value] of Object.entries(silverRates)) {
        if (value !== undefined) {
            localStorage.setItem(key, value);
        }
    }
}

// ========== LOAD GOLD RATES AND MAKING CHARGES ==========

// Function to load silver making charges
function loadSilverSettings() {
    let silverRates = [
        "20_30_gm_making", "30_50_gm_making", "50_70_gm_making", 
        "70_90_gm_making", "90_plus_making", "2ps_2_5_gm_making", 
        "2ps_above_5_gm_making", "4ps_0_10_gm_making", 
        "4ps_above_10_gm_making", "6ps_10_15_gm_making", "6ps_above_15_gm_making"
    ];
    
    silverRates.forEach(id => {
        let value = localStorage.getItem(id);
        let element = document.getElementById(id);
        if (value !== null && element) {
            element.value = value;
        }
    });


}



// ========== EXISTING FUNCTIONS (Modified) ==========

function making(weight, metalValue) {
    console.log(weight, metalValue)

    if (weight >= 3) {
        if (metalValue == "18" || metalValue == "22") {
            currmaking = localStorage.getItem("making_18_22K")
            return currmaking
        } else {
            currmaking = localStorage.getItem("making_20K")
            return currmaking
        }
    }
    else {
        if (weight >= 1 && weight < 2.5) {
            currmaking = localStorage.getItem("making_1_to_2.5gm")
            return currmaking
        }
        else if (weight >= 2.5 && weight < 3) {
            currmaking = localStorage.getItem("making_2.5_to_3gm")
            return currmaking
        }
        else {
            currmaking = localStorage.getItem("making_0_to_1gm")
            return currmaking
        }
    }
}

function finalrates(metalValue) {
    if (metalValue == "18") {
        return localStorage.getItem("goldRate_18K") / 10
    }
    if (metalValue == "20") {
        return localStorage.getItem("goldRate_20K") / 10
    }
    if (metalValue == "22") {
        return localStorage.getItem("goldRate_22K") / 10
    }
    if (metalValue == "1") {
        return localStorage.getItem("silver") / 1000
    }
}

// ========== BILL COLLECTION ARRAY ==========

let billsArray = [];
let currentBillData = null;

// ========== MAIN CALCULATE FUNCTION (Modified for Silver) ==========

function calculate() {
    let metalValue = document.getElementById("metal").value;
    let weight = parseFloat(document.getElementById("weight").value);
    
    if (isNaN(weight) || weight <= 0) {
        alert("Please enter valid weight");
        return;
    }
    
    let finalmaking_rates = 0;
    let silverMakingCharge = 0;
    let silverItemType = null;
    
    if (metalValue != "1") {
        // GOLD Calculation
        finalmaking_rates = making(weight, metalValue)
        console.log("Gold making %:", finalmaking_rates)
    } else {
        // SILVER Calculation - Get making charge based on selected type
        silverItemType = document.getElementById("silverItemType")?.value;
        if (!silverItemType) {
            alert("Please select silver item type");
            return;
        }
        silverMakingCharge = getSilverMakingCharge(weight, silverItemType);
        finalmaking_rates = 0; // No percentage for silver
        console.log("Silver making charge (₹):", silverMakingCharge)
    }

    let finalrates_pr_gram = finalrates(metalValue)
    console.log("Rate per gram:", finalrates_pr_gram)
    
    let amount_before_gst = 0;
    
    if (metalValue != "1") {
        // GOLD: weight * rate + making charge percentage
        amount_before_gst = weight * finalrates_pr_gram + (finalmaking_rates / 100) * (weight * finalrates_pr_gram);
    } else {
        // SILVER: weight * rate + fixed making charge in rupees
        amount_before_gst = weight * finalrates_pr_gram + silverMakingCharge;
    }
    
    console.log("Amount before GST:", amount_before_gst)

    let amount_after_gst = amount_before_gst + (amount_before_gst / 100 * 3);
    console.log("Amount after GST:", amount_after_gst)

    // Round to nearest tens
    let rounded_before_gst = Math.round(amount_before_gst / 10) * 10;
    let rounded_after_gst = Math.round(amount_after_gst / 10) * 10;

    let result_before_gst = document.getElementById("result_before_gst");
    result_before_gst.classList.remove("green-text", "red-text");
    
    let result_after_gst = document.getElementById("result_after_gst");
    result_after_gst.classList.remove("green-text", "red-text");

    if (metalValue != "1") {
        // GOLD Display
        result_before_gst.innerHTML = `= ₹ ${rounded_before_gst} &nbsp;&nbsp;&nbsp;&nbsp ( INCLUDING ${finalmaking_rates}% making charges )`
        result_before_gst.classList.add("green-text");
        result_after_gst.classList.add("green-text");
        
        // Store for bill collection (GOLD)
        currentBillData = {
            metalType: document.getElementById("metal").options[document.getElementById("metal").selectedIndex].text,
            metalValue: metalValue,
            weight: weight,
            makingCharges: `${finalmaking_rates}%`,
            amountBeforeGST: rounded_before_gst,
            amountAfterGST: rounded_after_gst
        };
    } else {
        // SILVER Display
        let itemTypeText = "";
        switch(silverItemType) {
            case "payal": itemTypeText = "Payal "; break;
            case "bichhiya_2ps": itemTypeText = "Bichhiya - 2 Piece "; break;
            case "bichhiya_4ps": itemTypeText = "Bichhiya - 4 Piece "; break;
            case "bichhiya_6ps": itemTypeText = "Bichhiya - 6 Piece "; break;
        }
        
        result_before_gst.innerHTML = `= ₹ ${rounded_before_gst} &nbsp;&nbsp;&nbsp;&nbsp ( ${itemTypeText} - Making Charge: ₹${silverMakingCharge} )`
        result_before_gst.classList.add("red-text");
        result_after_gst.classList.add("green-text");
        
        // Store for bill collection (SILVER)
        currentBillData = {
            metalType: `Silver - ${itemTypeText}`,
            metalValue: metalValue,
            weight: weight,
            makingCharges: `₹${silverMakingCharge}`,
            amountBeforeGST: rounded_before_gst,
            amountAfterGST: rounded_after_gst
        };
    }

    result_after_gst.innerHTML = `= ₹ ${rounded_after_gst} &nbsp;&nbsp;&nbsp;&nbsp ( INCLUDING 3% GST )`;
}

// ========== BILL COLLECTION FUNCTIONS ==========

function addToBillList() {
    if (!currentBillData) {
        alert("Please calculate a price first!");
        return;
    }
    
    if (isNaN(currentBillData.weight) || currentBillData.weight <= 0) {
        alert("Please enter valid weight");
        return;
    }
    
    billsArray.push({
        id: Date.now(),
        date: new Date().toLocaleString(),
        metalType: currentBillData.metalType,
        weight: currentBillData.weight,
        makingCharges: currentBillData.makingCharges,
        amount: currentBillData.amountAfterGST
    });
    
    displayBillsTable();
    saveBillsToStorage();
    
    document.getElementById('result_before_gst').innerHTML = '';
    document.getElementById('result_after_gst').innerHTML = '';
    document.getElementById('weight').value = '';
    currentBillData = null;
    
    alert("Bill added successfully!");
}

function displayBillsTable() {
    let tbody = document.getElementById('billTableBody');
    let grandTotal = 0;
    
    if (!tbody) return;
    
    if (billsArray.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No bills added yet</td></tr>';
        let grandTotalElement = document.getElementById('grandTotal');
        if (grandTotalElement) grandTotalElement.innerHTML = '💰 Grand Total: ₹0';
        return;
    }
    
    let html = '';
    billsArray.forEach((bill, index) => {
        grandTotal += bill.amount;
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${bill.date}</td>
                <td>${bill.metalType}</td>
                <td>${bill.weight}g</td>
                <td>₹${bill.amount.toLocaleString('en-IN')}</td>
                <td><button onclick="deleteBill(${bill.id})" style="background-color: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Delete</button></td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    let grandTotalElement = document.getElementById('grandTotal');
    if (grandTotalElement) {
        grandTotalElement.innerHTML = `💰 Grand Total: ₹${grandTotal.toLocaleString('en-IN')}`;
    }
}

function deleteBill(id) {
    if (confirm('Are you sure you want to delete this bill?')) {
        billsArray = billsArray.filter(bill => bill.id !== id);
        displayBillsTable();
        saveBillsToStorage();
    }
}

function clearAllBills() {
    if (confirm('Are you sure you want to clear ALL bills?')) {
        billsArray = [];
        displayBillsTable();
        saveBillsToStorage();
    }
}

function loadBillsFromStorage() {
    let savedBills = localStorage.getItem('jewelryBills');
    if (savedBills) {
        billsArray = JSON.parse(savedBills);
        displayBillsTable();
    }
}

function saveBillsToStorage() {
    localStorage.setItem('jewelryBills', JSON.stringify(billsArray));
}

// ========== SAVE SETTINGS FUNCTION (Modified) ==========

function saveSettings() {
    // Gold rates
    let goldRate_18K = document.getElementById("18K_goldRate")?.value;
    let goldRate_20K = document.getElementById("20K_goldRate")?.value;
    let goldRate_22K = document.getElementById("22K_goldRate")?.value;
    let silver = document.getElementById("silver")?.value;
    let making_0_to_1gm = document.getElementById("0gm_making")?.value;
    let making_1_to_25gm = document.getElementById("1gm_making")?.value;
    let making_25_to_3gm = document.getElementById("2.5gm_making")?.value;
    let making_20K = document.getElementById("20K_making")?.value;
    let making_18_22K = document.getElementById("18_22K_making")?.value;

    if (goldRate_18K) localStorage.setItem("goldRate_18K", goldRate_18K);
    if (goldRate_20K) localStorage.setItem("goldRate_20K", goldRate_20K);
    if (goldRate_22K) localStorage.setItem("goldRate_22K", goldRate_22K);
    if (silver) localStorage.setItem("silver", silver);
    if (making_0_to_1gm) localStorage.setItem("making_0_to_1gm", making_0_to_1gm);
    if (making_1_to_25gm) localStorage.setItem("making_1_to_2.5gm", making_1_to_25gm);
    if (making_25_to_3gm) localStorage.setItem("making_2.5_to_3gm", making_25_to_3gm);
    if (making_20K) localStorage.setItem("making_20K", making_20K);
    if (making_18_22K) localStorage.setItem("making_18_22K", making_18_22K);
    
    // Save silver making charges
    saveSilverSettings();
    
    
    let statusElement = document.getElementById("status");
    if (statusElement) {
        statusElement.innerText = "Saved successfully!";
        setTimeout(() => {
            statusElement.innerText = "";
        }, 3000);
    }
}

// ========== SILVER ITEM TYPE TOGGLE ==========

function toggleSilverOptions() {
    let metalValue = document.getElementById("metal")?.value;
    let silverOptions = document.getElementById("silverOptions");
    if (silverOptions) {
        silverOptions.style.display = metalValue == "1" ? "block" : "none";
    }
}


// ========== ON PAGE LOAD ==========
// ========== LOAD GOLD RATES AND MAKING CHARGES ==========

function loadGoldSettings() {
    // Load Gold Rates
    let goldRate_18K = localStorage.getItem("goldRate_18K");
    let goldRate_20K = localStorage.getItem("goldRate_20K");
    let goldRate_22K = localStorage.getItem("goldRate_22K");
    let silver = localStorage.getItem("silver");
    
    if (goldRate_18K) document.getElementById("18K_goldRate").value = goldRate_18K;
    if (goldRate_20K) document.getElementById("20K_goldRate").value = goldRate_20K;
    if (goldRate_22K) document.getElementById("22K_goldRate").value = goldRate_22K;
    if (silver) document.getElementById("silver").value = silver;
    
    // Load Gold Making Charges
    let making_0_to_1gm = localStorage.getItem("making_0_to_1gm");
    let making_1_to_25gm = localStorage.getItem("making_1_to_2.5gm");
    let making_25_to_3gm = localStorage.getItem("making_2.5_to_3gm");
    let making_20K = localStorage.getItem("making_20K");
    let making_18_22K = localStorage.getItem("making_18_22K");
    
    if (making_0_to_1gm) document.getElementById("0gm_making").value = making_0_to_1gm;
    if (making_1_to_25gm) document.getElementById("1gm_making").value = making_1_to_25gm;
    if (making_25_to_3gm) document.getElementById("2.5gm_making").value = making_25_to_3gm;
    if (making_20K) document.getElementById("20K_making").value = making_20K;
    if (making_18_22K) document.getElementById("18_22K_making").value = making_18_22K;
}

// ========== SET DEFAULT VALUES FOR FIRST TIME ==========

function setDefaultGoldValues() {
    if (!localStorage.getItem("goldRate_18K")) {
        localStorage.setItem("goldRate_18K", "50000");
        localStorage.setItem("goldRate_20K", "55000");
        localStorage.setItem("goldRate_22K", "60000");
        localStorage.setItem("silver", "80000");
        localStorage.setItem("making_0_to_1gm", "10");
        localStorage.setItem("making_1_to_2.5gm", "15");
        localStorage.setItem("making_2.5_to_3gm", "18");
        localStorage.setItem("making_20K", "12");
        localStorage.setItem("making_18_22K", "15");
    }
}


//     loadBillsFromStorage();
//     loadSilverSettings();
//     toggleSilverOptions();

    
//     // Add event listener for metal type change
//     let metalSelect = document.getElementById("metal");
//     if (metalSelect) {
//         metalSelect.addEventListener("change", toggleSilverOptions);
//     }
// };

window.onload = function() {
    setDefaultGoldValues();  // Set defaults if first time
    loadGoldSettings();      // Load gold rates and making charges
    loadSilverSettings();    // Load silver making charges
    loadBillsFromStorage();  // Load saved bills
    toggleSilverOptions();   // Setup silver options visibility
    
    let metalSelect = document.getElementById("metal");
    if (metalSelect) {
        console.log(metalSelect)
        metalSelect.addEventListener("change", toggleSilverOptions);
    }
};