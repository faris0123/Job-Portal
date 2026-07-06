import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "jobportal_project.settings")
django.setup()

from jobportal_app.models import (
    User,
    Category,
    Company,
    EmployerProfile,
    Seeker_Profile,
    Job,
    SavedJob,
    Application,
    Jobalert,
)

import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "jobportal_project.settings")
django.setup()

from jobportal_app.models import (
    User,
    Category,
    Company,
    EmployerProfile,
    Seeker_Profile,
    Job,
    SavedJob,
    Application,
    Jobalert,
)

# -------------------------
# DELETE OLD DATA (Optional)
# -------------------------

Jobalert.objects.all().delete()
SavedJob.objects.all().delete()
Application.objects.all().delete()
Job.objects.all().delete()
EmployerProfile.objects.all().delete()
Seeker_Profile.objects.all().delete()
Company.objects.all().delete()
Category.objects.all().delete()
User.objects.all().delete()

# -------------------------
# ADD DATA BELOW HERE
# -------------------------

categories = [
    "Software Development",
    "Web Development",
    "Mobile Development",
    "Data Science",
    "Artificial Intelligence",
    "Machine Learning",
    "Cyber Security",
    "Cloud Computing",
    "DevOps",
    "UI/UX Design",
    "Database Administration",
    "Networking",
    "Project Management",
    "Digital Marketing",
    "Quality Assurance"
]

for category in categories:
    Category.objects.create(name=category)

print("15 Categories Added Successfully")

companies = [
    {
        "name": "Google India",
        "description": "Global technology company specializing in search, cloud computing and AI.",
        "website": "https://careers.google.com",
        "industry": "Information Technology",
        "size": "100000+"
    },
    {
        "name": "Microsoft India",
        "description": "Software, cloud and enterprise technology solutions.",
        "website": "https://careers.microsoft.com",
        "industry": "Information Technology",
        "size": "100000+"
    },
    {
        "name": "Amazon India",
        "description": "E-commerce and cloud computing company.",
        "website": "https://www.amazon.jobs",
        "industry": "E-Commerce",
        "size": "100000+"
    },
    {
        "name": "Infosys",
        "description": "Global leader in digital services and consulting.",
        "website": "https://www.infosys.com",
        "industry": "IT Services",
        "size": "300000+"
    },
    {
        "name": "TCS",
        "description": "Leading IT services and consulting company.",
        "website": "https://www.tcs.com",
        "industry": "IT Services",
        "size": "600000+"
    },
    {
        "name": "Wipro",
        "description": "Technology services and consulting company.",
        "website": "https://www.wipro.com",
        "industry": "IT Services",
        "size": "250000+"
    },
    {
        "name": "IBM India",
        "description": "Hybrid cloud and AI solutions provider.",
        "website": "https://www.ibm.com",
        "industry": "Technology",
        "size": "300000+"
    },
    {
        "name": "Oracle",
        "description": "Enterprise software and database solutions.",
        "website": "https://www.oracle.com",
        "industry": "Software",
        "size": "140000+"
    },
    {
        "name": "Zoho",
        "description": "Cloud-based business software company.",
        "website": "https://www.zoho.com",
        "industry": "Software",
        "size": "15000+"
    },
    {
        "name": "Accenture",
        "description": "Global professional services company.",
        "website": "https://www.accenture.com",
        "industry": "Consulting",
        "size": "700000+"
    },
    {
        "name": "Capgemini",
        "description": "Consulting, technology and engineering services.",
        "website": "https://www.capgemini.com",
        "industry": "Consulting",
        "size": "350000+"
    },
    {
        "name": "Cognizant",
        "description": "IT consulting and outsourcing services.",
        "website": "https://www.cognizant.com",
        "industry": "IT Services",
        "size": "300000+"
    },
    {
        "name": "Tech Mahindra",
        "description": "Digital transformation and IT solutions.",
        "website": "https://www.techmahindra.com",
        "industry": "Technology",
        "size": "150000+"
    },
    {
        "name": "HCL Technologies",
        "description": "Global technology company.",
        "website": "https://www.hcltech.com",
        "industry": "Technology",
        "size": "220000+"
    },
    {
        "name": "Deloitte",
        "description": "Professional consulting and advisory services.",
        "website": "https://www.deloitte.com",
        "industry": "Consulting",
        "size": "450000+"
    }
]

for company in companies:
    Company.objects.create(
        name=company["name"],
        description=company["description"],
        website=company["website"],
        industry=company["industry"],
        size=company["size"]
    )

print("15 Companies Added Successfully")

# -------------------------
# USERS
# -------------------------

seekers = []

for i in range(1, 6):
    user = User.objects.create_user(
        username=f"seeker{i}",
        email=f"seeker{i}@gmail.com",
        password="123456",
        role="Seeker"
    )
    seekers.append(user)

print("5 Seekers Added Successfully")


employers = []

for i in range(1, 6):
    user = User.objects.create_user(
        username=f"employer{i}",
        email=f"employer{i}@gmail.com",
        password="123456",
        role="Employer"
    )
    employers.append(user)

print("5 Employers Added Successfully")

# -------------------------
# JOBS
# -------------------------

companies = list(Company.objects.all())
categories = list(Category.objects.all())

job_titles = [
    "React Developer",
    "Python Django Developer",
    "Java Backend Developer",
    "Flutter Developer",
    "MERN Stack Developer",
    "Data Analyst",
    "AI Engineer",
    "Machine Learning Engineer",
    "DevOps Engineer",
    "Cloud Engineer",
    "Cyber Security Analyst",
    "UI/UX Designer",
    "QA Engineer",
    "Database Administrator",
    "Digital Marketing Executive"
]

locations = [
    "Kochi",
    "Bangalore",
    "Chennai",
    "Hyderabad",
    "Pune",
    "Mumbai",
    "Delhi",
    "Remote",
    "Trivandrum",
    "Coimbatore",
    "Noida",
    "Mysore",
    "Kolkata",
    "Ahmedabad",
    "Remote"
]

job_types = [
    "full-time",
    "part-time",
    "remote",
    "contract"
]

experience_levels = [
    "entry",
    "mid",
    "senior"
]

for i in range(15):
    Job.objects.create(
        title=job_titles[i],
        company=companies[i],
        category=categories[i],
        job_type=job_types[i % len(job_types)],
        experience_level=experience_levels[i % len(experience_levels)],
        salary_min=30000 + (i * 5000),
        salary_max=50000 + (i * 7000),
        location=locations[i],
        description=f"We are looking for a talented {job_titles[i]} to join our growing team.",
        requirements="""
• Bachelor's degree in Computer Science or related field
• Good communication skills
• Problem-solving ability
• Knowledge of relevant technologies
• Team player
""",
        is_active=True
    )

print("15 Jobs Added Successfully")

# -------------------------
# APPLICATIONS
# -------------------------

jobs = list(Job.objects.all())

statuses = [
    "in_review",
    "interview",
    "rejected",
    "hired"
]

for i in range(15):
    Application.objects.create(
        seeker=seekers[i % 5],
        job=jobs[i],
        status=statuses[i % len(statuses)]
    )

print("15 Applications Added Successfully")

# -------------------------
# SAVED JOBS
# -------------------------

for i in range(15):
    SavedJob.objects.create(
        seeker=seekers[i % 5],
        job=jobs[i]
    )

print("15 Saved Jobs Added Successfully")


# -------------------------
# JOB ALERTS
# -------------------------

keywords = [
    "React",
    "Python",
    "Java",
    "Flutter",
    "MERN",
    "Data",
    "AI",
    "Machine",
    "DevOps",
    "Cloud",
    "Cyber",
    "UI",
    "QA",
    "Database",
    "Marketing"
]

alert_locations = [
    "Kochi",
    "Bangalore",
    "Chennai",
    "Hyderabad",
    "Pune",
    "Mumbai",
    "Delhi",
    "Remote",
    "Trivandrum",
    "Coimbatore",
    "Noida",
    "Mysore",
    "Kolkata",
    "Ahmedabad",
    "Remote"
]

for i in range(15):
    Jobalert.objects.create(
        seeker=seekers[i % 5],
        keyword=keywords[i],
        category=categories[i],
        location=alert_locations[i]
    )

print("15 Job Alerts Added Successfully")