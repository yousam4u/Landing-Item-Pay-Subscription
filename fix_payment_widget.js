const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');

try {
    let html = fs.readFileSync(filePath, 'utf8');

    // 1. Improved Payment Widget Initialize Logic
    // We'll replace the existing initTossWidgets and showPaymentWidget functions
    // to handle the "Initialization Error" which often happens if the widget is initialized multiple times
    // or the DOM element is missing.

    const paymentFunctionsRegex = /async function initTossWidgets\(\) \{[\s\S]*?async function showPaymentWidget\(name, amount\) \{[\s\S]*?paymentWidget\.renderPaymentMethods\([\s\S]*?\}\);[\s\S]*?\}/;

    const newPaymentFunctions = `
        let paymentWidget = null;
        let paymentMethodsWidget = null;
        const clientKey = "test_gck_docs_O6G0yxWPjE7nM1JRy0rrE41m"; // Test Key
        const customerKey = "customer_" + Math.random().toString(36).substring(7);

        async function initTossWidgets() {
            try {
                // Prevent multiple initializations
                if (paymentWidget) return;

                const widgetElement = document.getElementById("payment-widget");
                if (!widgetElement) {
                    console.error("❌ Error: 'payment-widget' element not found in DOM.");
                    return;
                }

                // Ensure Toss SDK is loaded
                if (typeof TossPayments === 'undefined') {
                    console.error("❌ Error: TossPayments SDK not loaded.");
                    return;
                }

                paymentWidget = TossPayments(clientKey).widgets({ customerKey });
                console.log("✅ Toss Payment Widget Initialized Successfully.");
            } catch (err) {
                console.error("❌ Toss Initialization Error:", err);
            }
        }

        async function showPaymentWidget(name, amount) {
            // Check if widget is initialized, if not try once more
            if (!paymentWidget) {
                await initTossWidgets();
            }

            if (!paymentWidget) {
                alert("결제 위젯 초기화 중 오류가 발생했습니다. SDK 로드 상태를 확인해주세요.");
                return;
            }

            const overlay = document.getElementById('paymentPopup');
            const titleEl = document.getElementById('paymentPopupTitle');
            
            if (titleEl) titleEl.innerText = name;
            if (overlay) overlay.classList.add('active');

            try {
                // Re-render payment methods with new amount
                await paymentWidget.setAmount({
                    currency: "KRW",
                    value: amount,
                });

                await paymentWidget.renderPaymentMethods({
                    selector: "#payment-widget",
                    variantKey: "DEFAULT",
                });
                
                await paymentWidget.renderAgreement({
                    selector: "#agreement",
                    variantKey: "AGREEMENT",
                });

                // Attach final payment trigger to the button
                const payBtn = document.getElementById('tossPaySubmitBtn');
                if (payBtn) {
                    payBtn.onclick = async () => {
                        try {
                            await paymentWidget.requestPayment({
                                orderId: "order_" + Date.now(),
                                orderName: name,
                                customerName: "테스트결제",
                                customerEmail: "test@example.com",
                                successUrl: window.location.origin + "/success",
                                failUrl: window.location.origin + "/fail",
                            });
                        } catch (payErr) {
                            console.error("Payment Request Error:", payErr);
                        }
                    };
                }
            } catch (err) {
                console.error("❌ Error rendering payment widget:", err);
                alert("결제 서비스 연동 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
            }
        }
    `;

    // 2. Ensure the order of functions and variables is correct
    // Replace the old block with the new one
    html = html.replace(paymentFunctionsRegex, newPaymentFunctions);

    // 3. Make sure 'paymentPopup' has the 'payment-widget' div inside it in the HTML
    // Sometimes the div is missing or accidentally removed during layout edits
    if (!html.includes('id="payment-widget"')) {
       const popupHtml = `
    <!-- Payment Popup -->
    <div id="paymentPopup" class="popup-overlay">
        <div class="popup-bar">
            <div class="popup-bar-title" id="paymentPopupTitle">결제하기</div>
            <button class="popup-close" onclick="closePopup('paymentPopup')">✕</button>
        </div>
        <div class="form-container">
            <div id="payment-widget" style="width: 100%;"></div>
            <div id="agreement" style="width: 100%;"></div>
            <button id="tossPaySubmitBtn" class="submit-btn" style="margin-top: 30px;">결제 요청하기</button>
        </div>
    </div>`;
       html = html.replace('</body>', popupHtml + '\n</body>');
    }

    fs.writeFileSync(filePath, html, 'utf8');
    console.log('✅ Success! Payment Widget Logic Fixed.');
} catch (err) {
    console.error('❌ Error:', err.message);
}
