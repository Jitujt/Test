rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} { allow read, write: if false; }

    function isAdmin() {
      return request.auth != null && (
        request.auth.token.email == 'ajayking1075@gmail.com' || 
        request.auth.token.email == 'dateljitendra@gmail.com'
      );
    }

    match /exams/{examId} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /notes/{noteId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null;
    }
    
    // ... etc
  }
}