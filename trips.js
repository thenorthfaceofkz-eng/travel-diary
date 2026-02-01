import { db, auth, storage } from "./firebase.js";
import { collection, addDoc, getDocs, query, where } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

// ====== Просмотр путешествий на trips.html ======
const tripsList = document.getElementById("trips-list");

auth.onAuthStateChanged(async (user) => {
  if (user) {
    if (tripsList) {
      const tripsRef = collection(db, "trips");
      const q = query(tripsRef, where("userId", "==", user.uid));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        tripsList.innerHTML = "<p>У вас пока нет путешествий.</p>";
      } else {
        tripsList.innerHTML = "";
        querySnapshot.forEach((doc) => {
          const trip = doc.data();
          tripsList.innerHTML += `
            <div class="trip-card">
              <h3>${trip.title}</h3>
              <p>${trip.description}</p>
              ${trip.imageUrl ? `<img src="${trip.imageUrl}" alt="Фото" style="max-width:200px;">` : ""}
              ${trip.location ? `<p>Место: ${trip.location}</p>` : ""}
            </div>
          `;
        });
      }
    }
  } else {
    // Пользователь не авторизован → редирект на вход
    window.location.href = "index.html";
  }
});

// ====== Добавление путешествия на add-trip.html ======
const addTripForm = document.getElementById("add-trip-form");

if (addTripForm) {
  addTripForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = addTripForm.title.value;
    const description = addTripForm.description.value;
    const location = addTripForm.location.value || "";
    const imageFile = addTripForm.image.files[0];
    const user = auth.currentUser;

    if (user) {
      let imageUrl = "";

      // Загрузка картинки в Firebase Storage
      if (imageFile) {
        const storageRef = ref(storage, `images/${user.uid}/${Date.now()}_${imageFile.name}`);
        await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(storageRef);
      }

      // Сохраняем данные путешествия в Firestore
      await addDoc(collection(db, "trips"), {
        userId: user.uid,
        title,
        description,
        location,
        imageUrl,
        createdAt: new Date()
      });

      alert("Путешествие добавлено!");
      window.location.href = "trips.html";
    } else {
      alert("Вы не авторизованы");
      window.location.href = "index.html";
    }
  });
}
