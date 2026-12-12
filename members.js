const groups = [
  ['faculty', 'Faculty', 'Assistant Professor'],
  ['doctoral', 'Doctoral Researchers', 'PhD Student'],
  ['masters', "Master's Students", 'MPP Student'],
  ['staff', 'Project Staff', 'Project Staff'],
  ['alumni', 'Alumni', 'MPP'],
  ['interns', 'Former Interns', 'Former Intern'],
  ['lifetime', 'Executive Lifetime Member', 'Chief Walkability Officer']
];

const directory = document.querySelector('#directory');
const dialog = document.querySelector('#profile');
const details = document.querySelector('#details');

function add(parent, tag, text = '', className = '') {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  parent.append(element);
  return element;
}

function portrait(parent, member, lazy = false, src = member.photo || member.gallery?.find(Boolean)) {
  const image = add(parent, 'img');
  image.alt = '';
  image.loading = lazy ? 'lazy' : 'eager';
  const fallback = member.id === 'hana' ? 'portraits/dog.svg' : 'portraits/person.svg';
  image.onerror = () => {
    image.onerror = null;
    image.src = fallback;
  };
  image.src = src ? src + revision : fallback;
  return image;
}

function gallery(member) {
  add(details, 'h3', 'Photo gallery');
  const strip = add(details, 'div', '', 'gallery');
  member.gallery.forEach((src, i) => {
    const item = add(strip, src ? 'a' : 'span');
    if (src) {
      item.href = src + revision;
      item.target = '_blank';
      item.rel = 'noopener';
      item.setAttribute('aria-label', 'Open larger photo ' + (i + 1) + ' in a new tab');
    }
    portrait(item, member, true, src);
    if (!src) add(item, 'small', 'Photo pending');
  });
}

function openProfile(member, role, project) {
  details.replaceChildren();
  const heading = add(details, 'div', '', 'profile-heading');
  portrait(heading, member);
  const identity = add(heading, 'div');
  add(identity, 'h2', member.name).id = 'profile-name';
  add(identity, 'span', role, 'role');
  if (member.affiliation) add(identity, 'p', member.affiliation);
  if (member.bio) add(details, 'p', member.bio);

  const list = add(details, 'dl');
  function field(label, value, url) {
    if (!value) return;
    add(list, 'dt', label);
    const item = add(list, 'dd');
    if (url) add(item, 'a', value).href = url;
    else item.textContent = value;
  }
  field('Breed', member.breed);
  field('PhD title', member.phdTitle);
  if (!member.phdTitle) field('Research interests', member.research);
  field('Methodological expertise', member.methods);
  field('Enrolment', member.enrolment);
  field('Graduation', member.graduation && 'MPP ' + member.graduation);
  field('Internship', member.period);
  const supervisor = member.supervisor;
  if (supervisor) field(supervisor.label, supervisor.name, supervisor.url);
  if (project) {
    field('Project affiliation', 'Under the ' + project.affiliation);
    if (project.affiliation.startsWith('ANRF ')) field('Funding agency', 'Anusandhan National Research Foundation (ANRF)');
    if (member.research && project.theme !== member.research) field('Research theme', project.theme);
    field('Funded project', project.title, project.url);
  }
  field('Hobbies', member.hobbies);
  field('Tenure', member.tenure);
  for (const [label, url] of Object.entries(member.links || {})) {
    add(details, 'a', label, 'external').href = url;
  }
  if (member.gallery?.length) gallery(member);
  dialog.showModal();
  dialog.scrollTop = 0;
}

function render({members, projects}) {
  for (const [id, title, designation] of groups) {
    const entries = members.filter(m => m.categories.includes(id));
    if (!entries.length) continue;
    const section = add(directory, 'section');
    section.id = id;
    add(section, 'h2', title);
    if (id === 'masters') add(section, 'p', 'Master of Public Policy (MPP)');
    const compact = id === 'alumni' || id === 'interns';
    if (compact || id === 'masters') {
      entries.sort((a,b) => (b.graduation - a.graduation) || a.name.localeCompare(b.name));
    }
    let grid;
    let cohort;
    for (const member of entries) {
      if (!grid || (id === 'alumni' && cohort !== member.graduation)) {
        cohort = member.graduation;
        if (id === 'alumni') add(section, 'h3', 'MPP ' + cohort);
        grid = add(section, 'div', '', compact ? 'roster compact' : 'roster');
      }
      const project = id === 'alumni' ? null : projects[member.project];
      const role = id === 'alumni' ? 'MPP ' + cohort : designation;
      const card = add(grid, 'button', '', 'person');
      card.dataset.member = member.id;
      card.setAttribute('aria-haspopup', 'dialog');
      portrait(card, member, id !== 'faculty');
      const info = add(card, 'span', '', 'summary');
      add(info, 'strong', member.name);
      if (!compact) {
        add(info, 'span', role, 'role');
        const intro = id === 'staff' ? (project?.shortTitle ?? project?.title)
          : id === 'doctoral' ? member.keywords || member.research
          : member.affiliation || (id !== 'lifetime' && member.research);
        if (intro) add(info, 'span', intro);
        if (project) add(info, 'span', 'Under the ' + project.affiliation, 'grant');
      }
      card.onclick = () => {
        card.focus({preventScroll:true});
        // Keep academic details in the alumni profile for dual memberships.
        const profile = id === 'staff' && project
          ? {id: member.id, name: member.name, photo: member.photo}
          : member;
        openProfile(profile, role, project);
      };
    }
  }
}

// Native dialog handles Escape, modal focus containment and focus restoration.
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const revision = new URL(document.currentScript.src).search;
fetch('members.json' + revision)
  .then(response => response.json())
  .then(data => {
    render(data);
    // Resolve profile links after the directory has loaded.
    const id = location.hash.slice(1);
    const card = Array.from(directory.querySelectorAll('[data-member]'))
      .find(button => button.dataset.member === id);
    if (card) {
      card.scrollIntoView({block: 'center'});
      card.click();
    }
  })
  .catch(() => {
    directory.textContent = 'The directory could not load. Please refresh the page or ';
    add(directory, 'a', 'contact the lab').href = 'contacts.html';
  });
