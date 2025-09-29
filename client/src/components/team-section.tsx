import { Card, CardContent } from "@/components/ui/card";

export default function TeamSection() {
  const teamMembers = [
    {
      id: "rk-singh",
      name: "Mr. R.K. Singh",
      position: "Chairman & Managing Director",
      description: "20+ years Indian Army experience with intelligence wing and fire safety training. Ex-Fire Officer with Para Medical qualifications.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200"
    },
    {
      id: "santosh-pandey",
      name: "Mr. Santosh Pandey",
      position: "Chief of Client Coordination",
      description: "10+ years experience in client relationship management and business development.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200"
    },
    {
      id: "jay-prakash",
      name: "Jay Prakash Singh",
      position: "Chief of HR Solution and Admin",
      description: "10+ years in HR management and skill development programs.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200"
    },
    {
      id: "yamuna-singh",
      name: "Dep. Cmdt. Yamuna Singh",
      position: "Expert & Chief Trainer",
      description: "Specialized training programs and operational excellence management.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200"
    },
    {
      id: "bachcha-mishra",
      name: "Mr. Bachcha Mishra",
      position: "Ex-Sub Inspector Bihar Police",
      description: "Public relations and community engagement specialist.",
      image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200"
    },
    {
      id: "dp-yadav",
      name: "Hon. Capt. D.P. Yadav",
      position: "Ex-Indian Army Training Head",
      description: "Professional training and operational development.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200"
    }
  ];

  return (
    <section id="team" className="py-24 bg-card dark:bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="team-title">
              Our Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground" data-testid="team-subtitle">
              Experienced professionals with military and security backgrounds
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <Card 
                key={member.id}
                className="p-8 text-center group hover:shadow-xl transition-all duration-300 bg-background dark:bg-background"
                data-testid={`team-member-${member.id}`}
              >
                <CardContent className="p-0">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-primary/20 group-hover:border-primary/40 transition-colors object-cover"
                    data-testid={`team-image-${member.id}`}
                  />
                  <h3 className="text-xl font-bold mb-2" data-testid={`team-name-${member.id}`}>
                    {member.name}
                  </h3>
                  <p className="text-primary font-semibold mb-2" data-testid={`team-position-${member.id}`}>
                    {member.position}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`team-description-${member.id}`}>
                    {member.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
