import React from "react";

const Payment = () => {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>💸 Pay Page</h1>
      <p>This is a placeholder for the payment system.</p>
    </div>
  );
};

export default Payment;


// SİPARİŞ OLUŞTURMA İŞLEMLERİ TAMAMEN CARTTAN PAYMENTA ALINACAK
// SİİPARİŞ OLUŞTURAN YENİ PATH BACKENDDE ŞÖYLE @PostMapping("/payment-process")

//PAYMENT PAGE DE 2TANE BUTON OLACAK "ödemeden siparişi tamamla " ve "ödeme yap" 
// sadece ödeme yap butonu ödeme bilgilerini kontrol edecek
//her iki buton da backenddeki payment process fonksiyonuna yönlendiriliyor Order ve 
// paymentla ilgili tüm dtoları inceleyerek gerekli şeyler yollanacak (order için carttaki eski kod incelenebilir)