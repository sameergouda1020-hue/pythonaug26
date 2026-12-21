
from django.shortcuts import render
from django.http import Http404


# Dummy Blog Data
blogs = [
    {
        "id": 1,
        "title": "Getting Started with Python",
        "author": "Rahul Sharma",
        "category": "Programming",
        "date": "10 December 2026",
        "image": "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800",
        "short_description": "Learn the basics of Python programming and start your coding journey.",
        "content": "Python is one of the most popular programming languages. It is easy to learn and widely used in web development, automation, artificial intelligence and data science. Beginners can start with variables, data types, conditions, loops and functions."
    },
    {
        "id": 2,
        "title": "Why Learn Django?",
        "author": "Amit Kumar",
        "category": "Web Development",
        "date": "11 December 2026",
        "image": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        "short_description": "Discover how Django makes web development easier and faster.",
        "content": "Django is a powerful Python web framework used to build secure and scalable websites. It provides features like URL routing, views, templates, authentication and database management. It helps developers build web applications efficiently."
    },
    {
        "id": 3,
        "title": "Introduction to React",
        "author": "Priya Das",
        "category": "Frontend Development",
        "date": "12 December 2026",
        "image": "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
        "short_description": "Understand React and how it helps create interactive user interfaces.",
        "content": "React is a JavaScript library used to build user interfaces. It uses reusable components to organize application layouts. Developers can use state, props and hooks to create dynamic and interactive web applications."
    },
    {
        "id": 4,
        "title": "Importance of Responsive Web Design",
        "author": "Sneha Patel",
        "category": "Web Design",
        "date": "13 December 2026",
        "image": "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800",
        "short_description": "Learn why websites should work perfectly on mobile, tablet and desktop.",
        "content": "Responsive web design ensures that websites adapt to different screen sizes. CSS Flexbox, Grid and media queries help developers create layouts that work across mobile phones, tablets and desktop computers."
    },
    {
        "id": 5,
        "title": "Understanding Artificial Intelligence",
        "author": "Rohit Mishra",
        "category": "Technology",
        "date": "14 December 2026",
        "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
        "short_description": "Explore the basics of AI and its applications in everyday life.",
        "content": "Artificial Intelligence is a technology that enables machines to perform tasks that normally require human intelligence. AI is used in chatbots, image recognition, recommendation systems, healthcare and many other industries."
    },
    {
        "id": 6,
        "title": "Getting Started with JavaScript",
        "author": "Ankit Singh",
        "category": "Programming",
        "date": "15 December 2026",
        "image": "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800",
        "short_description": "Learn how JavaScript makes websites dynamic and interactive.",
        "content": "JavaScript is a programming language used to add interactivity to websites. It allows developers to handle events, validate forms, manipulate HTML elements and communicate with APIs."
    }
]



def home(request):
    latest_blogs = blogs[:3]

    return render(request, 'blog/home.html', {
        'blogs': latest_blogs
    })


def blog_list(request):
    return render(request, 'blog/blogs.html', {
        'blogs': blogs
    })


def blog_detail(request, blog_id):

    selected_blog = None

    for blog in blogs:
        if blog['id'] == blog_id:
            selected_blog = blog
            break

    if selected_blog is None:
        raise Http404("Blog not found")

    return render(request, 'blog/blog_detail.html', {
        'blog': selected_blog
    })
