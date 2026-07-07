let users = [
  { id: 1, name: "Ana", email: "ana@example.com" },
  { id: 2, name: "Luis", email: "luis@example.com" },
];

const getPageByLocaleAndSlug = (req, res) => {
  const { locale, slug } = req.params;

  res.json({
    locale: locale || req.locale,
    slug,
    message: `Page data for slug: ${slug}`,
    timestamp: new Date().toISOString(),
    source: 'Node REST API',
  });
};

const calculateNextSlug = (slug) => {
  if (!slug) return 'aaaa';

  const chars = slug.toLowerCase().split('');
  
  return chars.map(char => {
    if (char === 'z') {
      return 'a';
    } else if (char >= 'a' && char <= 'y') {
      return String.fromCharCode(char.charCodeAt(0) + 1);
    }
    return char;
  }).join('');
};

const getWildcardPage = (req, res) => {
  const actualSlug = req.params[0] || 'home';
  const locale = req.locale;
  const nextSlug = calculateNextSlug(actualSlug);

  res.json({
    actualslug: actualSlug,
    locale,
    nextSlug,
    timestamp: new Date().toISOString(),
  });
};


const getAAAA = (req, res) => {


  res.json({ locale: req.locale, message: "AAAA endpoint" });
};



const getBBBB = (req, res) => {


  res.json({ locale: req.locale, message: "BBBB endpoint" });
};

const getAAAACCC = (req, res) => {


  res.json({ locale: req.locale, message: "AAAACCCC endpoint" });
};




const getUsers = (req, res) => {
  res.json({ locale: req.locale, users });
};

const getUserById = (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found", locale: req.locale });
  }

  return res.json({ locale: req.locale, user });
};

const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required", locale: req.locale });
  }

  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  return res.status(201).json({ locale: req.locale, user: newUser });
};

const updateUser = (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found", locale: req.locale });
  }

  const { name, email } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;

  return res.json({ locale: req.locale, user });
};

const deleteUser = (req, res) => {
  const userIndex = users.findIndex((item) => item.id === Number(req.params.id));

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found", locale: req.locale });
  }

  users.splice(userIndex, 1);
  return res.status(204).send();
};

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getAAAA,
  getBBBB,
  getAAAACCC,
  getPageByLocaleAndSlug,
  getWildcardPage,
};
