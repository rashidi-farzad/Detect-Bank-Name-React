import { useState } from "react";
import "./App.css";

function App() {
  const [cardNumber, setCardNumber] = useState("");
  const [cvv2, setCvv2] = useState("");
  const [expireMonth, setExpireMonth] = useState("");
  const [expireYear, setExpireYear] = useState("");
  return (
    <>
      <div id="form-root">
        <div id="credit-card">
          <div class="card-header">
            <div class="card-price-field">
              <span> مبلغ خرید: </span>
              <span class="payment-price"> 250,000 </span>
              <span>تومان</span>
            </div>
          </div>
          <div class="card-content">
            <div id="cardNumber-field" class="field!">
              <p class="field-label">شماره کارت:</p>
              <div class="card-number-field">
                <p class="cardNumber-is-empty card-text-area"></p>
              </div>
            </div>
            <div class="grid grid-cols-2 w-full! mt-6">
              <div id="cvv2-field" class="field">
                <p class="field-label">شماره CVV2:</p>
                <div class="card-cvv2-field">
                  <p class="cvv2-is-empty card-text-area"></p>
                </div>
              </div>
              <div class="grid max-w-max grid-cols-2 justify-end ms-auto! gap-2">
                <div id="expire-month-field" class="field">
                  <p class="field-label">ماه انقضا:</p>
                  <div class="card-expireDate-field">
                    <p class="expireDate-is-empty card-text-area"></p>
                  </div>
                </div>
                <div id="expire-date-field" class="field">
                  <p class="field-label">سال انقضا:</p>
                  <div class="card-expireDate-field">
                    <p class="expireDate-is-empty card-text-area"></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="form-body">
          <div>
            <label for="first-digits" class="form-label">
              {" "}
              شماره کارت:{" "}
            </label>
            <div dir="ltr" class="form-cardNumber">
              <input
                id="first-digits"
                placeholder="****"
                type="number"
                class="cardNumber-input"
              />
              <input
                placeholder="****"
                type="number"
                class="cardNumber-input"
              />
              <input
                placeholder="****"
                type="number"
                class="cardNumber-input"
              />
              <input
                placeholder="****"
                type="number"
                class="cardNumber-input"
              />
            </div>
          </div>
          <div class="w-full!">
            <label for="cvv2-num" class="form-label">
              {" "}
              CVV2:{" "}
            </label>
            <div class="w-full">
              <input
                placeholder="***"
                id="cvv2-num"
                type="number"
                class="form-input"
              />
            </div>
          </div>
          <div class="w-full! form-expiration" dir="ltr">
            <div>
              <label for="yearExpiration-num" class="form-label">
                سال انقضا:
              </label>
              <div class="w-full">
                <input
                  id="yearExpiration-num"
                  type="number"
                  placeholder="**"
                  class="form-input"
                />
              </div>
            </div>
            <div>
              <label for="monthExpiration-num" class="form-label">
                ماه انقضا:
              </label>
              <div class="w-full">
                <input
                  id="monthExpiration-num"
                  type="number"
                  placeholder="**"
                  class="form-input"
                />
              </div>
            </div>
          </div>
        </div>
        <div id="form-buttons">
          <button id="cancel-button">انصراف</button>
          <button id="submit-button">تائید و پرداخت</button>
        </div>
        <div class="text-yellow-600 rounded-lg border border-yellow-300 text-xs space-y-1.5 p-3 bg-yellow-500/10 w-full border-t">
          <p class="">* تمامی فیلد ها اجباری هستند</p>
          <p class="">
            * جهت جلوگیری از باطل شدن کارت, اطلاعات خود را با دقت وارد نمائید
          </p>
          <p class="">* تمامی اطلاعات برای سامانه سبز پی محفوظ می‌باشد</p>
        </div>
      </div>

      <div id="background-overlay">
        <div id="background-orb"></div>
      </div>
    </>
  );
}

export default App;
