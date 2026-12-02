                        Frontend - React + Vite                    Backend - Python + FastAPI
(User / Browser) <--> (React UI --> API Request)  <--HTTP/JSON--> (API Enpoints --> threading.Lock() -> In memory variable)


Concurrency Strategy: 
We maintain concurrency in the backend by using a single worker process and Python's threading.Lock().

When multiple purchase requests arrive simultaneously, they can be handled by seperate threads. However, the lock ensure that only one thread at a time can modify the remaining ticket count.

We check once before the lock is acqured. This allows us to reject requests early if all tickets are sold already without making users wait. We do perform a second check within the lock to ensure that the count is still valid before we reduce the ticket count.

This prevents simultanious reductions in the count no matter how many users attempt to buy at once.

This approach would not work if we increased the number of workers as each would have their own memory and lock. 

Scalability:
If traffic was going to reach much larger numbers we would need to look into having a more perment scaleable solution like using a database.

Rather than using a simple in-memory variable we would store it in a database and use atomic SQL update to handle the purchases.

For example we could use an UPDATE statement with a WHERE condition to check if there are tickets left.

We could then check if any rows were updated and if none were the ticket purchace failed.

This would mean concurrency control is on the database allowing multiple backend workers to safely process purchase request without risking a negative ticket number.


KNOWN LIMITATIONS
Using an in memory variable to store the remaining number of tickets is not the best solution it restricts us from handing lots of requests efficently. It also introduces a continuity issue. If we update the python code the total number of tickets reset.

I would like to add an SQL database for storing the remaing ticket numbers but also a buy queue to keep track of orders that have not yet been handled allowing us to add an order id so we can restrict multiple copies of the same order.

I would like to expand the responces from the backend to include more intuitive HTTP responce status codes.