
## STEP 1 Login

1. Postman - User sends email and password from Postman.

2. server - Server receives the request.

3. MongoDB - Server goes to database and says — do I know this user?

4. server - Database returns the user.

5. server - Server checks password using bcrypt.

6. TOKEN - If correct, server creates a token.

7. Postman - Server sends token back to user. 

## STEP 2 — Protected Route

<img src="jwtAuth.png" alt="Protected Route" width="500" height="300">


<br>
<hr>
[ Postman ]
   (Token)

     ↓

[ Express Server ]

     ↓
[ Verify Token ]

     ↓

[ Allow / Deny ]


Now next time, user doesn’t send password.

1. token - User sends token.

2. server - Server checks — is this token valid?

3. If yes → allow access
If no → reject

## SIMPLE ANALOGY


Login is like showing ID.
Token is like getting a wristband.

Then: Next time, you don’t show ID again — you show wristband.

## IN OUR CODE


- findByCredentials → checking ID
- generateAuthToken → giving wristband
- tokens array → storing wristbands


**Password is used once. Token is used forever (until logout).**