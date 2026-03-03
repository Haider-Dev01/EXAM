const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDatabase() {
  try {
    console.log('🔄 Initializing database...\n');

    // First connection to create database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });

    console.log('✅ Connected to MySQL server');

    // Create database
    await connection.query(`
      CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}
      CHARACTER SET utf8mb4
      COLLATE utf8mb4_unicode_ci
    `);
    console.log(`✅ Database '${process.env.DB_NAME}' created/exists`);

    // Select database
    await connection.query(`USE ${process.env.DB_NAME}`);

    // Create users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'recruiter') DEFAULT 'recruiter',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Table "users" created/exists');

    // Create jobs table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS jobs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        description TEXT NOT NULL,
        requirements TEXT NOT NULL,
        location VARCHAR(100) DEFAULT 'Tunis',
        contract_type ENUM('CDI','CDD','Stage','Freelance') DEFAULT 'CDI',
        status ENUM('open','closed') DEFAULT 'open',
        created_by INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
      )
    `);
    console.log('✅ Table "jobs" created/exists');

    // Create applications table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS applications (
        id INT AUTO_INCREMENT PRIMARY KEY,
        job_id INT NOT NULL,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL,
        phone VARCHAR(20),
        cover_letter TEXT,
        cv_path VARCHAR(255),
        skills TEXT,
        score FLOAT DEFAULT 0,
        status ENUM('pending','reviewed','accepted','rejected') DEFAULT 'pending',
        applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
      )
    `);
    console.log('✅ Table "applications" created/exists');

    // Check if admin user exists
    const [users] = await connection.query(
      "SELECT id FROM users WHERE email = 'admin@techcorp.com'"
    );

    if (users.length === 0) {
      // Insert admin user with bcrypt hash for 'Admin123!'
      const adminHash = '$2b$10$Ly4HcZMT.P9QDl0/shMaLO3ogGNwk6EWSWw3UT7FMeRhUJZzt2PtO';
      await connection.query(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        ['Admin TechCorp', 'admin@techcorp.com', adminHash, 'admin']
      );
      console.log('✅ Admin user (admin@techcorp.com / Admin123!) inserted');
    } else {
      console.log('⏭️  Admin user already exists, skipping insert');
    }

    // Check if jobs exist
    const [jobs] = await connection.query('SELECT COUNT(*) as count FROM jobs');
    if (jobs[0].count === 0) {
      // Insert sample jobs
      await connection.query(
        'INSERT INTO jobs (title, description, requirements, location, contract_type, created_by) VALUES (?, ?, ?, ?, ?, ?)',
        [
          'Développeur Full-Stack React/Node',
          'Nous recherchons un développeur full-stack pour rejoindre notre équipe produit. Vous travaillerez sur notre plateforme SaaS en React et Node.js.',
          'React, Node.js, MySQL, REST API, Git, JavaScript',
          'Tunis',
          'CDI',
          1
        ]
      );
      await connection.query(
        'INSERT INTO jobs (title, description, requirements, location, contract_type, created_by) VALUES (?, ?, ?, ?, ?, ?)',
        [
          'Ingénieur DevOps',
          'Gérer notre infrastructure cloud AWS, automatiser les déploiements CI/CD, garantir la disponibilité des services.',
          'Docker, Kubernetes, AWS, CI/CD, Linux, Terraform',
          'Tunis',
          'CDI',
          1
        ]
      );
      await connection.query(
        'INSERT INTO jobs (title, description, requirements, location, contract_type, created_by) VALUES (?, ?, ?, ?, ?, ?)',
        [
          'Développeur Frontend React',
          'Intégration de maquettes Figma, développement de composants React réutilisables, optimisation des performances.',
          'React, TypeScript, Tailwind CSS, Figma, HTML, CSS',
          'Sfax',
          'CDD',
          1
        ]
      );
      await connection.query(
        'INSERT INTO jobs (title, description, requirements, location, contract_type, created_by) VALUES (?, ?, ?, ?, ?, ?)',
        [
          'Stage — Data Analyst',
          'Analyse des données de recrutement, création de dashboards, rédaction de rapports hebdomadaires.',
          'Python, SQL, Excel, Power BI, Pandas, analyse de données',
          'Tunis',
          'Stage',
          1
        ]
      );
      console.log('✅ 4 sample jobs inserted');
    } else {
      console.log('⏭️  Jobs already exist, skipping insert');
    }

    // Check if applications exist
    const [apps] = await connection.query('SELECT COUNT(*) as count FROM applications');
    if (apps[0].count === 0) {
      // Insert sample applications
      await connection.query(
        'INSERT INTO applications (job_id, first_name, last_name, email, phone, cover_letter, skills, score, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [1, 'Ahmed', 'Ben Ali', 'ahmed@email.com', '+216 22 111 222',
         'Je suis passionné par le développement web et j\'ai 3 ans d\'expérience en React et Node.js.',
         'React, Node.js, MySQL, Git, JavaScript, HTML, CSS', 85, 'pending']
      );
      await connection.query(
        'INSERT INTO applications (job_id, first_name, last_name, email, phone, cover_letter, skills, score, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [1, 'Sara', 'Mansour', 'sara@email.com', '+216 55 333 444',
         'Diplômée en informatique, je maîtrise le stack MERN et souhaite rejoindre une équipe dynamique.',
         'React, MongoDB, Node.js, Express, Git', 65, 'reviewed']
      );
      await connection.query(
        'INSERT INTO applications (job_id, first_name, last_name, email, phone, cover_letter, skills, score, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [2, 'Karim', 'Trabelsi', 'karim@email.com', '+216 98 555 666',
         'Ingénieur DevOps avec 4 ans d\'expérience sur AWS et Kubernetes.',
         'Docker, Kubernetes, AWS, Linux, CI/CD, Jenkins', 90, 'accepted']
      );
      await connection.query(
        'INSERT INTO applications (job_id, first_name, last_name, email, phone, cover_letter, skills, score, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [3, 'Leila', 'Chaouachi', 'leila@email.com', '+216 77 777 888',
         'Développeuse frontend spécialisée React, j\'adore créer des interfaces modernes et accessibles.',
         'React, TypeScript, CSS, Tailwind CSS, Figma, HTML', 95, 'pending']
      );
      console.log('✅ 4 sample applications inserted');
    } else {
      console.log('⏭️  Applications already exist, skipping insert');
    }

    await connection.end();
    console.log('\n✅ Database initialization completed successfully!');
    process.exit(0);

  } catch (err) {
    console.error('\n❌ Database initialization failed:');
    console.error(err.message);
    process.exit(1);
  }
}

initDatabase();
