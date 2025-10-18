const API_URL = '/contacts';

async function fetchContacts() {
  const res = await fetch(API_URL);
  const data = await res.json();
  const tbody = document.getElementById('contactsTable');
  tbody.innerHTML = '';
  data.forEach(c => {
    tbody.innerHTML += `
      <tr>
        <td>${c.id}</td>
        <td><input type="text" value="${c.name}" id="name-${c.id}" class="form-control"></td>
        <td><input type="email" value="${c.email}" id="email-${c.id}" class="form-control"></td>
        <td><input type="text" value="${c.phone}" id="phone-${c.id}" class="form-control"></td>
        <td>
          <button class="btn btn-success btn-sm" onclick="updateContact(${c.id})">Update</button>
          <button class="btn btn-danger btn-sm" onclick="deleteContact(${c.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

async function addContact(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, phone })
  });
  e.target.reset();
  fetchContacts();
}

async function updateContact(id) {
  const name = document.getElementById(`name-${id}`).value;
  const email = document.getElementById(`email-${id}`).value;
  const phone = document.getElementById(`phone-${id}`).value;

  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, phone })
  });
  fetchContacts();
}

async function deleteContact(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchContacts();
}

document.getElementById('contactForm').addEventListener('submit', addContact);
fetchContacts();
