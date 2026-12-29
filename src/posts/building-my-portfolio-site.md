---
title: Building my portfolio site
date: 2026-12-28
summary: How I turned my portfolio into a book you can flip through.
draft: false
---

## Why a book?

Reading has always been an important part of my life, and when I was thinking of ways to share more about myself through a portfolio website, making it a book seemed like an obvious choice.

## Process

The page that had been living at lucasfilla.com for the last year was a very basic business-card-esque website. Simple and to the point. That was the idea behind it.

![My old site](/images/business-card-style-website.png)

I wanted a big upgrade from this, which led me to...

## Designing it

The first step to completely revamping my website was coming up with a rough design. I knew that I wanted it to be a book, but I didn't know exactly what that meant. So, I set out to put my thoughts on Figma.

![My Figma designs](/images/figma-design-lucasfilla.com.png)

Once I had a rough idea sketched out on Figma, I asked friends and family around me for advice on improving it. The most meaningful conversation I had during this phase was about what I would do when there's too much content on a single page. There were two obvious choices here: 
- Make the user flip pages, like a real book.
- Have the page scroll. 

Flipping would have stayed more true to the idea of a book, but it would have been harder to read and use. So I made a sacrifice and went with having a single page scroll when content overflows. I think this was the better choice overall for two reasons. One, it maintains readability for the user and streamlines their content access, and two, it was easier for me to implement. 

That brings me to...

## Implementing it

The first big challenge of implementing the book was making the pages turn. Every page flip is an illusion. Each is a sheet with a front and a back, laid on top of the book and removed when it lands. This means that to make it look like the pages in the book were actually turning, I had to have each page from the user's start point to end point flip up with real content while the page underneath stayed correct too.

Then, I had to make the tabs turn with the pages too. 

![Emoji disintegrating into dust](/images/disintegrating-emoji.gif)

*[GIF from Tenor](https://tenor.com/view/emoji-emoji-disintegrating-emoji-disappearing-meme-21st-century-gif-24891417)*

This was definitely the most difficult part of the whole project, for many reasons.

**1. Every tab needed a doppelganger.**

To fix this, I had to add a picture of the tab to each turning sheet and hide the real one until the page landed. 

**2. Each tab needed a front and a back.**

A tab on the right side has to end up on the left, so the front of the turning sheet had to carry a right-sided tab and the back had to carry a left-sided one. AND you had to see them switch as the page passes the middle.

**3. The tabs aren't all the same length.**

Depending on where you are in the book, each tab gets a little shorter the further it is from the page you're on, so they look like they're attached to different pages in the stack. This means that the tabs that *aren't* turning have to change lengths too, because pages are being added on top of them.

**4. Timing**

Ohhhh my goodness. The timing was so difficult to get correct. The pages turning, the pages underneath, and the tabs all had to move together at the perfect times. If any of them was off, the entire page turn just looked... wrong.

Then, there was the resume ribbon. I tried having it turn with the pages at first. I tried sliding it up then down. I tried fading it in and out. NOTHING looked right. So, after all that work on timing, I decided the best answer was to just leave it alone. Now it just stays there. 

## Conclusion

In this town everyone relaxes during winter break. 

HUSS HUSS HUSS. 

HUSS HUSS HUSS. 
 
Not me. I spent nearly 40 hours obsessing over creating the perfect portfolio website. And honestly, I'm glad I did. 

I had been putting off making this for sooo long. And I don't know why. All in all, this was super fun to design and build, and I'm really happy how it turned out. 

I hope you like it as much as I do.

Cheers,\
Lucas
