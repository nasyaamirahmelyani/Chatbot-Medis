$(document).ready(function () {
  symptoms = JSON.parse(symptoms);
  let input = $("#message-text");
  let sendBtn = $("#send");
  let startOverBtn = $("#start-over");
  let dataList = $("#symptoms-list");
  let chat = $("#conversation");

  // Penanganan untuk setiap input pada field pesan
  input.on("input", function () {
    let insertedValue = $(this).val();
    $("#symptoms-list").empty();

    if (insertedValue.length > 1) {
      ssymptoms = $.fn.getSuggestedSymptoms(insertedValue);
      if (ssymptoms.length === 0) {
        $(".symptoms-list-container ").slideUp();
      } else {
        for (let i = 0; i < ssymptoms.length; i++) {
          var li = document.createElement("li");
          li.textContent = ssymptoms[i];
          dataList.append(li);
        }
        $(".symptoms-list-container ").slideDown();
      }
    } else {
      $(".symptoms-list-container ").slideUp();
    }
  });

  startOverBtn.on("click", function () {
    $.fn.startOver();
  });

  sendBtn.on("click", function () {
    $.fn.handleUserMessage();
  });

  // Penanganan untuk klik pada salah satu gejala yang disarankan
  dataList.on("click", "li", function () {
    input.val($(this).text());
    $(".symptoms-list-container ").slideUp();
  });
  //todo: blur pada input - tidak bekerja dengan klik item saran

  input.on("blur", function () {
    $(".symptoms-list-container ").slideUp();
  });

  input.on("keypress", function (e) {
    if (e.which == 13) {
      $.fn.handleUserMessage();
    }
  });

  // Fungsi penanganan untuk mengirim pesan
  $.fn.handleUserMessage = function () {
    if (input.val()) {
      $.fn.appendUserMessage();
      $.fn.getPredictedSymptom();
      input.val("");
      chat.animate({
        scrollTop: $("#conversation .message-body:last-child").position().top,
      });
    }
  };

  $.fn.startOver = function () {
    $.fn.getPredictedSymptom(true);
    $("#conversation").empty();
    const text =
      "Selamat datang! Saya adalah Chatbot Medis, tapi Anda bisa memanggil saya Meddy. Gejala apa yang saat ini Anda alami? Ketika Anda telah memasukkan semua gejala, silakan ketik '<b>Selesai</b>'. Pastikan Anda memasukkan gejala sebanyak mungkin agar prediksi dapat seakurat mungkin.";
    $("#conversation").append(
      `<div class="row message-previous"><div class="col-sm-12 previous"></div></div><div class="row message-body"><div class="col-sm-12 message-main-receiver"><div class="receiver"><div class="message-text">${text}</div></div></div></div>`
    );
    input.val("");
  };

  // Membuat elemen pesan yang baru dikirim
  $.fn.appendUserMessage = function () {
    var text = input.val();
    $("#conversation").append(
      `<div class="row message-body"><div class="col-sm-12 message-main-sender"><div class="sender"><div class="message-text">${text}</div></div></div></div>`
    );
  };

  $.fn.appendBotMessage = function (text) {
    $("#conversation").append(
      `<div class="row message-body"><div class="col-sm-12 message-main-receiver"><div class="receiver"><div class="message-text">${text}</div></div></div></div>`
    );
  };

  // Mengambil prediksi untuk ditampilkan sebagai pesan bot
  $.fn.getPredictedSymptom = function (again) {
    var text = input.val();
    if (again) text = "selesai";

    $.ajax({
      url: "http://127.0.0.1:5000/symptom",
      data: JSON.stringify({ sentence: text }),
      contentType: "application/json; charset=utf-8",
      dataType: "json",
      type: "POST",
      success: function (response) {
        console.log(response);
        if (!again) $.fn.appendBotMessage(response);
      },
      error: function () {
        console.log("Error");
      },
    });
  };

  $.fn.getSuggestedSymptoms = function (val) {
    let suggestedSymptoms = [];
    $.each(symptoms, function (i, v) {
      if (v.includes(val)) {
        suggestedSymptoms.push(v);
      }
    });
    return suggestedSymptoms.slice(0, 3);
  };
});