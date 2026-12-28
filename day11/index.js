const bcrypt = require('bcrypt');

const password = 'Jraa@1234';

async function hashPassword(){
    // salt + hashing
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log(hashedPassword);
}
Z
hashPassword();

// $2b$10$h.LJ6cFiOSudSZoD6waLGelytolqmWaSfIFyN7HgudbrZ698tiw/2
// bcryptversion , salt rounds , hashing