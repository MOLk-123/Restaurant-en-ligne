const router = require("express").Router();
const bcrypt = require("bcryptjs");
const config = require("config");
const jwt = require("jsonwebtoken");
const User = require("../../models/User");
const multer = require('multer');


// @route   POST api/users/register
// @desc    Register new user
// @access  Public


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/'); // Dossier où les images seront stockées
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname); // Nom unique pour chaque fichier
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Vérifiez que le fichier est une image
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only images are allowed!'), false);
    }
  }
});



/*router.post("/register", (req, res) => {
    const { username, email, password, role, phone, address, photo } = req.body;

    // Check if any required fields are missing
    if (!username || !email || !password || !phone || !address) {
        return res.status(400).send({ status: "notok", msg: "Please enter all required data" });
    }

    // Check if email already exists
    User.findOne({ email: email })
        .then((user) => {
            if (user) {
                return res.status(400).send({ status: "notokmail", msg: "Email already exists" });
            }

            // Create a new user instance
            const newUser = new User({
                username,
                email,
                password,
                role,
                phone,
                address,
                photo
            });

            // Generate salt and hash password
            bcrypt.genSalt(10, (err, salt) => {
                if (err) {
                    return res.status(500).send({ status: "error", msg: "Internal server error" });
                }

                bcrypt.hash(newUser.password, salt, (err, hash) => {
                    if (err) {
                        return res.status(500).send({ status: "error", msg: "Internal server error" });
                    }

                    // Replace plain password with hashed password
                    newUser.password = hash;

                    // Save the user to the database
                    newUser.save()
                        .then((user) => {
                            // Generate JWT token
                            jwt.sign(
                                { id: user.id },
                                config.get("jwtSecret"),
                                { expiresIn: config.get("tokenExpire") },
                                (err, token) => {
                                    if (err) {
                                        return res.status(500).send({ status: "error", msg: "Internal server error" });
                                    }

                                    // Send response with token and user details
                                    return res.status(200).send({ status: "ok", msg: "Successfully registered", token, user });
                                }
                            );
                        })
                        .catch(err => {
                            return res.status(500).send({ status: "error", msg: "Internal server error" });
                        });
                });
            });
        })
        .catch(err => {
            return res.status(500).send({ status: "error", msg: "Internal server error" });
        });
});*/



router.post('/register', upload.single('photo'), (req, res) => {
  const { username, email, password, role, phone, address } = req.body;
  const photo = req.file ? req.file.path : null; // Chemin de l'image téléchargée

  // Vérifiez que tous les champs requis sont remplis
  if (!username || !email || !password || !phone || !address || !photo) {
    return res.status(400).send({ status: "notok", msg: "Please enter all required data" });
  }

  // Vérifiez si l'email existe déjà
  User.findOne({ email: email })
    .then((user) => {
      if (user) {
        return res.status(400).send({ status: "notokmail", msg: "Email already exists" });
      }

      // Créez une nouvelle instance utilisateur
      const newUser = new User({
        username,
        email,
        password,
        role,
        phone,
        address,
        photo
      });

      // Générer le hash du mot de passe
      bcrypt.genSalt(10, (err, salt) => {
        if (err) {
          return res.status(500).send({ status: "error", msg: "Internal server error" });
        }

        bcrypt.hash(newUser.password, salt, (err, hash) => {
          if (err) {
            return res.status(500).send({ status: "error", msg: "Internal server error" });
          }

          // Remplacez le mot de passe par son hash
          newUser.password = hash;

          // Sauvegardez l'utilisateur dans la base de données
          newUser.save()
            .then((user) => {
              // Générer le token JWT
              jwt.sign(
                { id: user.id },
                config.get("jwtSecret"),
                { expiresIn: config.get("tokenExpire") },
                (err, token) => {
                  if (err) {
                    return res.status(500).send({ status: "error", msg: "Internal server error" });
                  }

                  // Réponse avec le token et les détails utilisateur
                  return res.status(200).send({ status: "ok", msg: "Successfully registered", token, user });
                }
              );
            })
            .catch(err => {
              return res.status(500).send({ status: "error", msg: "Internal server error" });
            });
        });
      });
    })
    .catch(err => {
      return res.status(500).send({ status: "error", msg: "Internal server error" });
    });
});



// @route   POST api/users/login-user
// @desc    Login user
// @access  Public
router.post("/login-user", (req, res) => {
   const { email, password } = req.body;

   if (!email || !password) {
     return res.status(400).json({ error: "Please provide email and password" });
   }

   User.findOne({ email: email }).then((user) => {
     if (!user) {
       return res.status(401).json({ error: "User not found" });
     }

     bcrypt.compare(password, user.password).then((isMatch) => {
       if (!isMatch) {
         return res.status(401).json({ error: "Incorrect password" });
       }

       // Add user role to response
       jwt.sign(
         { id: user._id, role: user.role },
         config.get("jwtSecret"),
         { expiresIn: config.get("tokenExpire") },
         (err, token) => {
           if (err) {
             console.error(err);
             return res.status(500).json({ error: "Internal server error" });
           }

           // Return token and role in the response
           return res.status(200).json({ token, role: user.role,user:user._id });
         }
       );
     });
   }).catch((err) => {
     console.error(err);
     return res.status(500).json({ error: "Internal server error" });
   });
});

// Lire tous les utilisateurs (READ)
router.get('/all', async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des utilisateurs', error });
  }
});

// Lire un utilisateur par ID (READ)
router.get('/:id', async (req, res) => {
   const { id } = req.params;

   try {
     const user = await User.findById(id);
     if (!user) {
       return res.status(404).json({ message: 'Utilisateur non trouvé' });
     }
     res.status(200).json(user);
   } catch (error) {
     res.status(500).json({ message: 'Erreur lors de la récupération de l\'utilisateur', error });
   }
});

// Mettre à jour un utilisateur par ID (UPDATE)
/*router.put('/:id', async (req, res) => {
   const { id } = req.params;
   const { username, email, password, role, phone, address, photo } = req.body;

   try {
     const updatedUser = await User.findByIdAndUpdate(
       id,
       { username, email, password, role, phone, address, photo },
       { new: true }
     );
     if (!updatedUser) {
       return res.status(404).json({ message: 'Utilisateur non trouvé' });
     }
     res.status(200).json({ message: 'Utilisateur mis à jour avec succès', updatedUser });
   } catch (error) {
     res.status(500).json({ message: 'Erreur lors de la mise à jour de l\'utilisateur', error });
   }
});*/
router.put('/:id', upload.single('photo'), async (req, res) => {
  const { id } = req.params;
  const { username, email, password, role, phone, address } = req.body;
  const photo = req.file ? req.file.filename : undefined; // Vérifie si un fichier a été envoyé

  try {
    // Préparer les données à mettre à jour
    const updateData = { username, email, password, role, phone, address };
    if (photo) {
      updateData.photo = photo; // Ajouter la photo si elle est envoyée
    }

    const updatedUser = await User.findByIdAndUpdate(id, updateData, { new: true });

    if (!updatedUser) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    res.status(200).json({ message: 'Utilisateur mis à jour avec succès', updatedUser });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la mise à jour de l\'utilisateur', error });
  }
});

// Mettre à jour le statut de l'utilisateur
router.put('/update-status/:id', async (req, res) => {
    const { status } = req.body; // statut peut être 'favoris' ou 'liste_rouge'
    const userId = req.params.id;
  
    if (!['favoris', 'liste_rouge', 'normal'].includes(status)) {
      return res.status(400).json({ error: 'Statut invalide' });
    }
  
    try {
      const user = await User.findByIdAndUpdate(userId, { status }, { new: true });
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
});
  
// Supprimer un utilisateur par ID (DELETE)
router.delete('/:id', async (req, res) => {
   const { id } = req.params;

   try {
     const deletedUser = await User.findByIdAndDelete(id);
     if (!deletedUser) {
       return res.status(404).json({ message: 'Utilisateur non trouvé' });
     }
     res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
   } catch (error) {
     res.status(500).json({ message: 'Erreur lors de la suppression de l\'utilisateur', error });
   }
});

module.exports = router;
