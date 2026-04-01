<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
  apiKey: "AIzaSyCwJzdUHI_FwyYwAUi3j0zGj6CL7rP_dcw",
    projectId: "loginform-f8746",
    storageBucket: "loginform-f8746.firebasestorage.app",
    messagingSenderId: "63837603349",
    appId: "1:63837603349:web:7bfc7c0621a9448c21301c",
    measurementId: "G-VTEMNN8FV3"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>