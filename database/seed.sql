USE app_db;

DELETE FROM comments;
DELETE FROM posts;
DELETE FROM todos;
DELETE FROM user_passwords;
DELETE FROM users;

ALTER TABLE comments AUTO_INCREMENT = 1;
ALTER TABLE posts AUTO_INCREMENT = 1;
ALTER TABLE todos AUTO_INCREMENT = 1;
ALTER TABLE user_passwords AUTO_INCREMENT = 1;
ALTER TABLE users AUTO_INCREMENT = 1;

INSERT INTO users (name, username, email) VALUES
  ('Leanne Graham', 'leanne', 'leanne@example.com'),
  ('Ervin Howell', 'ervin', 'ervin@example.com');

INSERT INTO user_passwords (user_id, password) VALUES
  (1, 'password123'),
  (2, 'password123');

INSERT INTO todos (user_id, title, completed) VALUES
  (1, 'Go for a walk.', TRUE),
  (1, 'Take out the garbage.', FALSE),
  (2, 'Walk the dog.', FALSE);

INSERT INTO posts (user_id, title, body) VALUES
  (1, 'First post', 'This is the first post body.'),
  (1, 'Second post', 'This is another post body.'),
  (2, 'Hello from user two', 'This post belongs to the second user.');

INSERT INTO comments (post_id, name, body) VALUES
  (1, 'First Comment', 'Nice post.'),
  (1, 'Second Comment', 'Thanks for sharing.'),
  (3, 'Third Comment', 'This comment is on user two post.');
