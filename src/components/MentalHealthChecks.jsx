import { Activity, Wind, Heart, Moon, Headphones } from "phosphor-react";

// Component to display mental health resources and checks
function MentalHealthChecks() {
  // Define mental health resources
  const checks = [
    {
      icon: Activity, // Icon for mood tracking
      label: "Mood Tracker", // Resource label
      link: "https://www.moodtracker.com/", // External link
    },
    {
      icon: Wind, // Icon for breathing exercises
      label: "Breathing Exercises",
      link: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/",
    },
    {
      icon: Heart, // Icon for self-care
      label: "Self-Care Tips",
      link: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health",
    },
    {
      icon: Moon, // Icon for mindfulness and sleep
      label: "Mindfulness and Sleep",
      link: "https://www.mindful.org/the-ultimate-guide-to-mindfulness-for-sleep/",
    },
    {
      icon: Headphones, // Icon for university support
      label: "University Support Services",
      link: "https://www.qmul.ac.uk/welfare/",
    },
  ];

  return (
    // Section container for mental health resources
    <section className="mental-health">
      <h2>Mental Wellness Check-In</h2>
      {/* Render each resource as a clickable item */}
      <div className="checks-grid">
        {checks.map((check, index) => (
          <a
            style={{ color: "white" }} // Ensure text is white
            key={index} // Unique key for React list rendering
            className="check-item" // Apply styling
            href={check.link} // Link to external resource
            target="_blank" // Open in new tab
          >
            {/* Display the icon for this resource */}
            <check.icon size={28} weight="fill" className="check-icon" />
            {/* Display the label for this resource */}
            <span>{check.label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default MentalHealthChecks;
