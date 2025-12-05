"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Code2, BookOpen, Zap } from "lucide-react"

export default function AdminDashboard() {
  const [expandedSection, setExpandedSection] = useState<string | null>("java")

  const javaIntegrationNotes = [
    {
      title: "Spring Boot Backend Integration",
      description: "Connect your flight booking with Spring Boot microservices",
      code: `// Java Spring Boot REST Controller
@RestController
@RequestMapping("/api/flights")
public class FlightController {
    @Autowired
    private FlightService flightService;
    
    @GetMapping("/search")
    public ResponseEntity<List<Flight>> searchFlights(
        @RequestParam String from,
        @RequestParam String to,
        @RequestParam String date) {
        return ResponseEntity.ok(
            flightService.searchFlights(from, to, date)
        );
    }
    
    @PostMapping("/book")
    public ResponseEntity<Booking> createBooking(
        @RequestBody BookingRequest request) {
        return ResponseEntity.ok(
            flightService.createBooking(request)
        );
    }
}`,
    },
    {
      title: "MongoDB Driver with Java",
      description: "Connect to MongoDB using Java MongoDB Driver",
      code: `// Java MongoDB Connection
import com.mongodb.client.*;
import com.mongodb.MongoClient;

public class MongoDBConnection {
    private static MongoClient mongoClient;
    private static MongoDatabase database;
    
    public static void connect() {
        mongoClient = MongoClients.create(
            "mongodb+srv://krishnapunjabi708:<password>@krishnadatabase.370tmgd.mongodb.net/?appName=KrishnaDatabase"
        );
        database = mongoClient.getDatabase("KrishnaDatabase");
    }
    
    public static MongoCollection<Document> getFlightsCollection() {
        return database.getCollection("flights");
    }
    
    public static void searchFlights(String from, String to) {
        MongoCollection<Document> flights = getFlightsCollection();
        Bson filter = Filters.and(
            Filters.eq("from", from),
            Filters.eq("to", to)
        );
        flights.find(filter).forEach(doc -> 
            System.out.println(doc.toJson())
        );
    }
}`,
    },
    {
      title: "Razorpay Payment Integration in Java",
      description: "Integrate Razorpay payment gateway with Java backend",
      code: `// Java Razorpay Integration
import com.razorpay.*;
import org.json.JSONObject;

public class RazorpayPaymentProcessor {
    private RazorpayClient client;
    
    public RazorpayPaymentProcessor() throws RazorpayException {
        this.client = new RazorpayClient(
            System.getenv("RAZORPAY_KEY_ID"),
            System.getenv("RAZORPAY_KEY_SECRET")
        );
    }
    
    public Order createOrder(long amount, String currency) 
            throws RazorpayException {
        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", amount * 100); // Amount in paise
        orderRequest.put("currency", currency);
        orderRequest.put("receipt", "booking_" + System.currentTimeMillis());
        
        return client.Orders.create(orderRequest);
    }
    
    public boolean verifyPayment(String orderId, 
            String paymentId, String signature) 
            throws RazorpayException {
        JSONObject options = new JSONObject();
        options.put("amount", 1000);
        options.put("currency", "INR");
        options.put("receipt", "receipt#1");
        
        String payload = orderId + "|" + paymentId;
        // Verify signature in production
        return true;
    }
}`,
    },
    {
      title: "Email Notifications with Java",
      description: "Send booking confirmation emails using Java Mail API",
      code: `// Java Email Service
import javax.mail.*;
import javax.mail.internet.*;
import java.util.Properties;

public class EmailNotificationService {
    private static final String FROM_EMAIL = "bookings@skyline.com";
    private static final String SMTP_HOST = "smtp.gmail.com";
    private static final int SMTP_PORT = 587;
    
    public void sendBookingConfirmation(String toEmail, 
            String bookingId, String flightDetails) {
        Properties props = new Properties();
        props.put("mail.smtp.host", SMTP_HOST);
        props.put("mail.smtp.port", SMTP_PORT);
        props.put("mail.smtp.auth", "true");
        props.put("mail.smtp.starttls.enable", "true");
        
        Session session = Session.getInstance(props, 
            new Authenticator() {
            @Override
            protected PasswordAuthentication 
                    getPasswordAuthentication() {
                return new PasswordAuthentication(
                    System.getenv("SMTP_USER"),
                    System.getenv("SMTP_PASSWORD")
                );
            }
        });
        
        try {
            Message message = new MimeMessage(session);
            message.setFrom(new InternetAddress(FROM_EMAIL));
            message.setRecipients(Message.RecipientType.TO, 
                InternetAddress.parse(toEmail));
            message.setSubject(
                "Booking Confirmed - " + bookingId);
            message.setText("Your flight booking details:\\n" + 
                flightDetails);
            
            Transport.send(message);
            System.out.println(
                "Email sent successfully to: " + toEmail);
        } catch (MessagingException e) {
            e.printStackTrace();
        }
    }
}`,
    },
    {
      title: "JWT Authentication in Java",
      description: "Implement JWT token-based authentication for your API",
      code: `// Java JWT Authentication
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import java.util.Date;

public class JWTTokenProvider {
    private static final String SECRET_KEY = 
        System.getenv("JWT_SECRET");
    private static final long EXPIRATION_TIME = 86400000; // 24 hours
    
    public String generateToken(String userId, String email) {
        return Jwts.builder()
            .setSubject(userId)
            .claim("email", email)
            .setIssuedAt(new Date())
            .setExpiration(
                new Date(System.currentTimeMillis() + EXPIRATION_TIME))
            .signWith(
                Keys.hmacShaKeyFor(SECRET_KEY.getBytes()),
                SignatureAlgorithm.HS256)
            .compact();
    }
    
    public String validateToken(String token) {
        try {
            return Jwts.parserBuilder()
                .setSigningKey(
                    Keys.hmacShaKeyFor(SECRET_KEY.getBytes()))
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
        } catch (JwtException e) {
            System.out.println("Invalid JWT token: " + e.getMessage());
            return null;
        }
    }
}`,
    },
  ]

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      <div className="flex-1 max-w-6xl w-full mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Flight Booking System - Admin Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Technical documentation and Java integration examples for backend developers
          </p>
        </div>

        {/* System Architecture */}
        <Card className="bg-card border border-border p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">System Architecture</h2>
          </div>
          <div className="space-y-4 text-sm">
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="font-semibold mb-2">Frontend (Next.js)</p>
              <p className="text-muted-foreground">
                React 19 with TypeScript • Tailwind CSS • SWR for data fetching • Local authentication with localStorage
              </p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="font-semibold mb-2">Backend (Node.js / Java)</p>
              <p className="text-muted-foreground">
                Next.js API routes for Node.js • Spring Boot for Java microservices • REST API architecture • JWT
                authentication
              </p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="font-semibold mb-2">Database (MongoDB)</p>
              <p className="text-muted-foreground">
                Collections: users, flights, bookings, payments, notifications • Connection: MongoDB Atlas
              </p>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="font-semibold mb-2">Payment Processing (Razorpay)</p>
              <p className="text-muted-foreground">
                Order creation • Payment verification • INR currency support • Webhook for payment confirmations
              </p>
            </div>
          </div>
        </Card>

        {/* Java Integration Guide */}
        <Card className="bg-card border border-border p-8">
          <div className="flex items-center gap-3 mb-8">
            <Zap className="w-6 h-6 text-accent" />
            <h2 className="text-2xl font-bold">Java Backend Integration Guide</h2>
          </div>

          <div className="space-y-4">
            {javaIntegrationNotes.map((section, idx) => (
              <div key={idx} className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedSection(expandedSection === `java-${idx}` ? null : `java-${idx}`)}
                  className="w-full bg-muted/50 hover:bg-muted p-4 flex items-center justify-between transition"
                >
                  <div className="text-left">
                    <h3 className="font-semibold text-foreground">{section.title}</h3>
                    <p className="text-sm text-muted-foreground">{section.description}</p>
                  </div>
                  <div
                    className={`text-accent transition-transform ${
                      expandedSection === `java-${idx}` ? "rotate-180" : ""
                    }`}
                  >
                    ▼
                  </div>
                </button>

                {expandedSection === `java-${idx}` && (
                  <div className="bg-background/50 p-6 border-t border-border">
                    <pre className="bg-card/80 p-4 rounded-lg overflow-x-auto text-xs text-muted-foreground border border-border">
                      <code>{section.code}</code>
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Environment Variables */}
        <Card className="bg-card border border-border p-8 mt-8">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Required Environment Variables</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="font-mono text-sm font-semibold text-accent mb-2">Frontend Variables</p>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>NEXT_PUBLIC_RAZORPAY_KEY_ID</li>
                <li>NEXT_PUBLIC_API_URL</li>
              </ul>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="font-mono text-sm font-semibold text-accent mb-2">Backend Variables (Node.js)</p>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>DATABASE_URL=mongodb+srv://...</li>
                <li>RAZORPAY_KEY_ID=rzp_test_...</li>
                <li>RAZORPAY_KEY_SECRET=secret_key</li>
                <li>JWT_SECRET=your_secret_key</li>
              </ul>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="font-mono text-sm font-semibold text-accent mb-2">Backend Variables (Java)</p>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>MONGODB_URI=mongodb+srv://...</li>
                <li>RAZORPAY_KEY_ID=rzp_test_...</li>
                <li>RAZORPAY_KEY_SECRET=secret_key</li>
                <li>SMTP_HOST=smtp.gmail.com</li>
                <li>SMTP_USER=email@gmail.com</li>
                <li>SMTP_PASSWORD=app_password</li>
              </ul>
            </div>
            <div className="bg-muted/30 p-4 rounded-lg">
              <p className="font-mono text-sm font-semibold text-accent mb-2">MongoDB Connection</p>
              <code className="text-xs text-muted-foreground block break-all">
                mongodb+srv://krishnapunjabi708:&lt;password&gt;@krishnadatabase.370tmgd.mongodb.net/?appName=KrishnaDatabase
              </code>
            </div>
          </div>
        </Card>

        {/* Deployment Notes */}
        <Card className="bg-card border border-border p-8 mt-8">
          <h2 className="text-2xl font-bold mb-6">Deployment Instructions</h2>
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold mb-2 text-foreground">Next.js Frontend Deployment (Vercel)</h3>
              <pre className="bg-muted/30 p-3 rounded text-xs overflow-x-auto">
                {`1. Push code to GitHub
2. Connect to Vercel dashboard
3. Add environment variables in Vercel Settings
4. Deploy automatically on git push`}
              </pre>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-foreground">Java Spring Boot Deployment</h3>
              <pre className="bg-muted/30 p-3 rounded text-xs overflow-x-auto">
                {`1. Build: mvn clean package
2. Run: java -jar target/flight-booking.jar
3. Docker: Create Dockerfile and deploy to AWS/Azure/GCP
4. Environment: Set all variables in application.properties`}
              </pre>
            </div>
            <div>
              <h3 className="font-semibold mb-2 text-foreground">Database Setup</h3>
              <pre className="bg-muted/30 p-3 rounded text-xs overflow-x-auto">
                {`1. Create MongoDB Atlas account
2. Use provided URI: mongodb+srv://krishnapunjabi708:<password>@krishnadatabase.370tmgd.mongodb.net
3. Create collections: users, flights, bookings, payments, notifications
4. Add indexes for performance optimization`}
              </pre>
            </div>
          </div>
        </Card>

        {/* Database Schema */}
        <Card className="bg-card border border-border p-8 mt-8">
          <h2 className="text-2xl font-bold mb-6">MongoDB Collections Schema</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: "users",
                fields: ["_id", "email", "password", "firstName", "lastName", "createdAt", "updatedAt"],
              },
              {
                name: "flights",
                fields: ["_id", "airline", "from", "to", "departure", "arrival", "price", "seats", "date"],
              },
              {
                name: "bookings",
                fields: ["_id", "userId", "flightId", "passengers", "seats", "totalPrice", "status", "createdAt"],
              },
              {
                name: "payments",
                fields: ["_id", "bookingId", "orderId", "amount", "status", "paymentId", "createdAt"],
              },
            ].map((collection, idx) => (
              <div key={idx} className="bg-muted/30 p-4 rounded-lg">
                <p className="font-semibold text-accent mb-3">{collection.name}</p>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  {collection.fields.map((field, fidx) => (
                    <li key={fidx}>• {field}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Footer />
    </main>
  )
}
