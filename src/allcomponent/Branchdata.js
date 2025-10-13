const branchData = [
  {
    chead: "Head Office - Varachha",
    cpra: "401-404, 4th Floor, City\nCenter Complex, Nr. Yogichowk,\nVarachha Surat - 395006",

    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.4092422363237!2d72.88558427508626!3d21.21561448048081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f7084d49f51%3A0x2cdbfdfbb93f2c07!2sCreative%20Design%20%26%20Multimedia%20Institute!5e0!3m2!1sen!2sin!4v1757921630297!5m2!1sen!2sin",
  },
  {
    chead: "Branch 1 - Katargam",
    cpra: `324-327, 3rd Floor,
Laxmi Enclave,\n
Opp. Gajera School\n,
Katargam, Surat - 395004.`,
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.4092422363237!2d72.88558427508626!3d21.21561448048081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f7084d49f51%3A0x2cdbfdfbb93f2c07!2sCreative%20Design%20%26%20Multimedia%20Institute!5e0!3m2!1sen!2sin!4v1757921630297!5m2!1sen!2sin",
  },
  {
    chead: "Branch 2 - Mota Varachha",
    cpra: `B 201-203, 2nd Floor\n, 
Aditya Complex, VIP Circle,\n
Utran, Mota Varachha, Surat-395006.`,
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.4092422363237!2d72.88558427508626!3d21.21561448048081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f7084d49f51%3A0x2cdbfdfbb93f2c07!2sCreative%20Design%20%26%20Multimedia%20Institute!5e0!3m2!1sen!2sin!4v1757921630297!5m2!1sen!2sin",
  },
  {
    chead: "Branch 3 - Adajan",
    cpra: `201, 2nd Floor, Mega Royal,\n
Honey Park Cross Rd,\n
Adajan, Surat-395009.`,
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.4092422363237!2d72.88558427508626!3d21.21561448048081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f7084d49f51%3A0x2cdbfdfbb93f2c07!2sCreative%20Design%20%26%20Multimedia%20Institute!5e0!3m2!1sen!2sin!4v1757921630297!5m2!1sen!2sin",
  },
  {
    chead: "Branch 4 - Navsari",
    cpra: `201-208, 2nd Floor, Shree\n
Madhav Business Hub, Nr.\n
Bus Station, Opp.\n
District Court, Navsari-396445.`,
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.4092422363237!2d72.88558427508626!3d21.21561448048081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f7084d49f51%3A0x2cdbfdfbb93f2c07!2sCreative%20Design%20%26%20Multimedia%20Institute!5e0!3m2!1sen!2sin!4v1757921630297!5m2!1sen!2sin",
  },
  {
    chead: "Branch 5 - Dindoli",
    cpra: `401, 4th Floor, Dream Shoppers, Opp.\n
Dindoli Police Station,\n
Dindoli, Surat, Gujarat - 394210.`,
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.4092422363237!2d72.88558427508626!3d21.21561448048081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f7084d49f51%3A0x2cdbfdfbb93f2c07!2sCreative%20Design%20%26%20Multimedia%20Institute!5e0!3m2!1sen!2sin!4v1757921630297!5m2!1sen!2sin",
  },
  {
    chead: "Branch 6 - Sarthana",
    cpra: `101-103, 1st Floor, Blue \nStone Complex,
Nr. Shyamdham Temple,\n
Sarthana Jakatnaka, Surat, \nGujarat - 395006.`,
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.4092422363237!2d72.88558427508626!3d21.21561448048081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f7084d49f51%3A0x2cdbfdfbb93f2c07!2sCreative%20Design%20%26%20Multimedia%20Institute!5e0!3m2!1sen!2sin!4v1757921630297!5m2!1sen!2sin",
  },
  {
    chead: "Branch 7 - Ahmedabad",
    cpra: `31, 2nd Floor, Raspan \nArcade, Nr. Raspan 
Cross Road, Nikol\n, Ahmedabad - 382350.`,
    mapSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.4092422363237!2d72.88558427508626!3d21.21561448048081!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f7084d49f51%3A0x2cdbfdfbb93f2c07!2sCreative%20Design%20%26%20Multimedia%20Institute!5e0!3m2!1sen!2sin!4v1757921630297!5m2!1sen!2sin",
  },
];

export default branchData;
