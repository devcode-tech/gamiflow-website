'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const UseCases = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const useCases = [
    {
      title: 'Retail & Physical Stores',
      badge: 'Retail Stores',
      icon: '🛍️',
      headline: 'Make waiting time worth playing.',
      description: 'Turn store visits into interactive moments. Place QR codes at entrances, counters, tables, or checkout areas and let customers play while they wait, browse, or shop. Give customers a reason to interact with your brand beyond the purchase.',
      tags: ['In-store promotions', 'Waiting-time engagement', 'Customer incentives', 'Seasonal offers'],
      preview: {
        tag: 'Entrance & Checkout QR',
        game: 'Branded Spin & Win',
        reward: 'Instant In-Store Offer',
        touchpoint: 'QR codes on counters & displays'
      }
    },
    {
      title: 'Restaurants & Cafes',
      badge: 'Hospitality',
      icon: '🍽️',
      headline: 'A little play while they wait.',
      description: 'Give customers something fun to do while waiting for their orders. Place a game QR code on tables, menus, receipts, or counters. Distribute offers for their next visit, free add-ons, or special menu promotions.',
      tags: ['Table engagement', 'Repeat visits', 'Menu promotions', 'Customer rewards'],
      preview: {
        tag: 'Table & Menu QR Code',
        game: 'Order Wait-Time Game',
        reward: 'Free Add-On & Next Visit Offer',
        touchpoint: 'Tables, menus & receipts'
      }
    },
    {
      title: 'Ecommerce & Online Stores',
      badge: 'Online Stores',
      icon: '🛒',
      headline: 'Turn every purchase into another opportunity.',
      description: 'Bring gamification into the online shopping journey. Embed an interactive game on your order confirmation or Thank You page and reward customers with offers for their next purchase. Make the post-purchase experience more memorable while encouraging customers to come back.',
      tags: ['Post-purchase rewards', 'Repeat purchases', 'Customer retention', 'Promotional offers'],
      preview: {
        tag: 'Order Confirmation Embed',
        game: 'Post-Purchase Scratch Card',
        reward: 'Next-Order Discount Code',
        touchpoint: 'Thank You page website embed'
      }
    },
    {
      title: 'Influencers & Creators',
      badge: 'Content Creators',
      icon: '✨',
      headline: 'Give your audience more than something to watch.',
      description: 'Turn your audience into active participants. Share branded games through your video descriptions, social profiles, websites, or community channels. Distribute exclusive discount codes and sponsored rewards through interactive experiences.',
      tags: ['Audience engagement', 'Sponsored activations', 'Brand collaborations', 'Creator promotions'],
      preview: {
        tag: 'Bio & Video Description Link',
        game: 'Creator Brand Activation',
        reward: 'Exclusive Sponsor Coupon',
        touchpoint: 'Social links & community channels'
      }
    },
    {
      title: 'Live Streamers',
      badge: 'Gaming Communities',
      icon: '🎮',
      headline: 'Bring your audience into the action.',
      description: 'Give viewers something to participate in beyond watching and chatting. Share a game link during live streams and let your community compete, play, and discover rewards. Create interactive moments that bring your audience closer to your content.',
      tags: ['Live-stream engagement', 'Community activities', 'Sponsor activations'],
      preview: {
        tag: 'Live Chat Drop',
        game: 'Community Mini-Game',
        reward: 'Sponsor & Community Perks',
        touchpoint: 'Pinned live stream link'
      }
    },
    {
      title: 'Newsletters & Publishers',
      badge: 'Media & Publications',
      icon: '📰',
      headline: 'Make sponsorships interactive.',
      description: 'Give sponsors a more engaging way to reach your readers. Create a branded mini-game around a sponsored offer and share it through your newsletter or publication. Instead of another static promotional placement, give readers an experience they can actually participate in.',
      tags: ['Newsletter sponsorships', 'Sponsored engagement', 'Audience interaction', 'Promotional partnerships'],
      preview: {
        tag: 'Sponsored Edition',
        game: 'Interactive Sponsor Challenge',
        reward: 'Partner Discount Offer',
        touchpoint: 'Direct newsletter link'
      }
    },
    {
      title: 'Marketing Agencies',
      badge: 'Client Campaigns',
      icon: '🚀',
      headline: 'Create engaging experiences for every client.',
      description: 'Give your clients a different way to connect with their audiences. Build branded games, configure rewards, and publish experiences across digital and physical channels. Manage multiple client activations and create repeatable engagement experiences without building games from scratch.',
      tags: ['Brand activations', 'Client promotions', 'QR campaigns', 'Experiential marketing', 'Seasonal campaigns'],
      preview: {
        tag: 'Multi-Client Workspace',
        game: 'Custom Branded Campaign',
        reward: 'Client Coupon Inventory',
        touchpoint: 'Omnichannel QR + Link + Embed'
      }
    },
    {
      title: 'Events & Trade Shows',
      badge: 'Exhibitions',
      icon: '🎪',
      headline: 'Turn event visitors into participants.',
      description: 'Make booths, exhibitions, and event spaces more interactive. Let visitors scan a QR code, play a quick game, and receive a reward. Create memorable brand interactions while encouraging visitors to engage with exhibitors and sponsors.',
      tags: ['Exhibition booths', 'Product launches', 'Event engagement', 'Sponsor activations'],
      preview: {
        tag: 'Exhibition Booth Stand',
        game: 'Instant Booth QR Game',
        reward: 'Sponsor Merch & Offers',
        touchpoint: 'Printed booth QR signage'
      }
    },
    {
      title: 'SaaS & Digital Products',
      badge: 'Digital Journeys',
      icon: '💻',
      headline: 'Make product engagement more rewarding.',
      description: 'Introduce games into your digital customer journey. Encourage visitors to explore your product, interact with your brand, or return for another experience.',
      tags: ['Website engagement', 'Product onboarding', 'Lead-generation incentives', 'Customer promotions'],
      preview: {
        tag: 'Interactive Product Tour',
        game: 'Website Embedded Game',
        reward: 'Extended Trial & Promo Credit',
        touchpoint: 'Landing page & onboarding embed'
      }
    }
  ];

  const coreFeatures = [
    {
      title: 'Game Library',
      subtitle: 'Start with a game, not a blank canvas.',
      desc: 'Explore a collection of hypercasual game formats designed for quick, accessible interactions. Choose a game that fits your audience and customize the experience to match your brand.'
    },
    {
      title: 'Brand & Themes',
      subtitle: 'Make every experience feel like your brand.',
      desc: 'Customize the look and feel of your games with your brand identity, visual assets, and themes. Create consistent experiences across different campaigns and touchpoints.'
    },
    {
      title: 'Flexible Reward Management',
      subtitle: 'You decide what players receive.',
      desc: 'Bring your own coupon codes or configure rewards through Gamiflow. Manage reward inventory and connect rewards to your experiences without losing control over your promotional offers.'
    },
    {
      title: 'Activations & Touchpoints',
      subtitle: 'One experience. Multiple ways to play.',
      desc: 'Organize your distribution through Activations and Touchpoints. Publish through QR codes, shareable links, and website embeds—and switch live experiences without changing QR codes or links.'
    },
    {
      title: 'Forms & Participant Collection',
      subtitle: 'Turn participation into meaningful connections.',
      desc: 'Collect participant information through configurable forms and connect engagement with your marketing activities.'
    },
    {
      title: 'Analytics & Insights',
      subtitle: 'Understand how people interact with your experiences.',
      desc: 'Track participation and gameplay performance. Understand which experiences attract attention, how people engage, and how your activations perform.'
    }
  ];

  return (
    <section id="use-cases" style={{ width: '100%', backgroundColor: '#ddebfb', padding: '90px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
      <div style={{ maxWidth: '1240px', width: '100%', padding: '0 20px', boxSizing: 'border-box' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px', textAlign: 'center', marginBottom: '50px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#1D4ED8', borderRadius: '2px' }} />
            <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: '#1D4ED8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Use Cases
            </span>
          </div>

          <motion.h2 
            style={{
              fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: isMobile ? '36px' : '58px',
              lineHeight: isMobile ? '42px' : '64px',
              color: '#0F172A',
              margin: 0
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {}
            }}
          >
            {"Built for every moment that matters.".split(" ").map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                  <motion.span
                    variants={{
                      hidden: { y: '100%', opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < arr.length - 1 && ' '}
              </React.Fragment>
            ))}
          </motion.h2>

          <p style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '17px', lineHeight: '26px', color: '#334155', maxWidth: '660px', margin: 0 }}>
            Gamiflow adapts to the way businesses, creators, and communities interact with their audiences.
          </p>
        </div>

        {/* Use Cases Tab Navigation (wrapping clean pills for all 9 audiences) */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '32px',
          justifyContent: 'center'
        }}>
          {useCases.map((uc, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '999px',
                backgroundColor: activeTab === idx ? '#2563EB' : '#FFFFFF',
                color: activeTab === idx ? '#FFFFFF' : '#1E293B',
                border: activeTab === idx ? '1px solid #2563EB' : '1px solid rgba(37, 99, 235, 0.16)',
                fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
                fontWeight: 600,
                fontSize: '14px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: activeTab === idx ? '0 4px 12px rgba(37, 99, 235, 0.25)' : '0 2px 6px rgba(0,0,0,0.02)',
                transition: 'all 0.2s ease'
              }}
            >
              <span>{uc.icon}</span>
              <span>{uc.title}</span>
            </button>
          ))}
        </div>

        {/* Selected Use Case Card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '28px',
          padding: isMobile ? '24px' : '42px',
          border: '1px solid rgba(37, 99, 235, 0.12)',
          boxShadow: '0 20px 50px rgba(37, 99, 235, 0.08)',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: '40px',
          alignItems: 'center',
          marginBottom: '90px'
        }}>
          <div style={{ flex: 1.3, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#1D4ED8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {useCases[activeTab].badge}
            </span>
            <h3 style={{
              fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: isMobile ? '28px' : '36px',
              lineHeight: '1.15',
              color: '#0F172A',
              margin: 0
            }}>
              {useCases[activeTab].headline}
            </h3>
            <p style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '16px', lineHeight: '26px', color: '#334155', margin: 0 }}>
              {useCases[activeTab].description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
              {useCases[activeTab].tags.map((tag, idx) => (
                <span key={idx} style={{
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: '#1D4ED8',
                  backgroundColor: '#EFF6FF',
                  padding: '6px 12px',
                  borderRadius: '999px'
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div style={{
            flex: 1,
            backgroundColor: '#1D4ED8',
            borderRadius: '22px',
            padding: '26px',
            color: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            width: isMobile ? '100%' : 'auto',
            boxSizing: 'border-box'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', color: '#FFFFFF', fontWeight: 700, textTransform: 'uppercase' }}>
                {useCases[activeTab].preview.tag}
              </span>
              <span style={{ fontSize: '10px', backgroundColor: 'rgba(255,255,255,0.16)', padding: '3px 10px', borderRadius: '999px', fontWeight: 600 }}>
                ACTIVATION PREVIEW
              </span>
            </div>
            
            <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '14px', padding: '18px' }}>
              <span style={{ fontSize: '12px', color: '#FFFFFF' }}>Selected Experience:</span>
              <h4 style={{ fontSize: '21px', fontWeight: 800, margin: '4px 0 12px 0', color: '#FFFFFF' }}>
                {useCases[activeTab].preview.game}
              </h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '16px' }}>🎁</span>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: '#FFFFFF' }}>{useCases[activeTab].preview.reward}</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: '#FFFFFF' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>Touchpoint: {useCases[activeTab].preview.touchpoint}</span>
            </div>
          </div>
        </div>

        {/* Feature Grid Header */}
        <div id="features" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center', marginBottom: '44px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '8px', height: '8px', backgroundColor: '#1D4ED8', borderRadius: '2px' }} />
            <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '15px', color: '#1D4ED8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Platform Capabilities
            </span>
          </div>
          <h2 style={{
            fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: isMobile ? '34px' : '48px',
            lineHeight: isMobile ? '40px' : '54px',
            color: '#0F172A',
            margin: 0,
            maxWidth: '780px'
          }}>
            Everything you need to create an engaging experience.
          </h2>
        </div>

        {/* 6 Core Platform Feature Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)',
          gap: '22px'
        }}>
          {coreFeatures.map((feat, i) => (
            <div
              key={i}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '28px',
                border: '1px solid rgba(37, 99, 235, 0.12)',
                boxShadow: '0 6px 20px rgba(37, 99, 235, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', backgroundColor: '#1D4ED8', borderRadius: '2px' }} />
                <span style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: '#1D4ED8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {feat.title}
                </span>
              </div>
              <h4 style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '23px', fontWeight: 400, color: '#0F172A', margin: 0, lineHeight: '1.25' }}>
                {feat.subtitle}
              </h4>
              <p style={{ fontFamily: "var(--font-plus-jakarta-sans), 'Plus Jakarta Sans', sans-serif", fontSize: '14.5px', lineHeight: '23px', color: '#475569', margin: 0 }}>
                {feat.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default UseCases;
