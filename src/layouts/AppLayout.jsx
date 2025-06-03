"use client"

import { useState, useEffect } from "react"
import { AppShell, Burger, Group, NavLink, Text, Badge, Stack } from "@mantine/core"
import {
  IconHome2,
  IconClock,
  IconCalendar,
  IconChartBar,
  IconClipboardList,
  IconSearch,
  IconUserPlus,
  IconSettings,
  IconTrophy, // Added this icon for rankings
} from "@tabler/icons-react"
import { Link, useLocation, Outlet } from "react-router-dom"
import logo from "../assets/logo.png"

export default function AppLayout() {
  // Track both mobile visibility and sidebar width separately
  const [mobileOpened, setMobileOpened] = useState(false)
  const [desktopOpened, setDesktopOpened] = useState(false) // Collapsed by default
  const [currentTime, setCurrentTime] = useState(new Date())
  const location = useLocation()

  const navItems = [
    { to: "/kaizen/dashboard", label: "Dashboard", icon: IconChartBar },
    { to: "/kaizen/admin", label: "Admin Panel", icon: IconSettings },
    { to: "/kaizen/rankingsweb", label: "Rankings", icon: IconTrophy },
    { to: "/kaizen/master-data-web", label: "Pass Data", icon: IconSearch },  // Added this navigation item
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (date) => {
    const options = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
    return date.toLocaleDateString("en-US", options)
  }

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: desktopOpened ? 300 : 80,
        breakpoint: "sm",
        collapsed: { mobile: !mobileOpened, desktop: !desktopOpened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger
              opened={mobileOpened || desktopOpened}
              onClick={() => {
                // On mobile, toggle the mobile opened state
                if (window.innerWidth < 768) {
                  setMobileOpened(!mobileOpened)
                } else {
                  // On desktop, toggle the desktop opened state
                  setDesktopOpened(!desktopOpened)
                }
              }}
              size="sm"
            />
            <img src={logo || "/placeholder.svg"} alt="Logo" style={{ width: "40px", height: "40px" }} />
            <Text size="xl">Kaizen Tracking</Text>
          </Group>
          <Group>
            <Badge size="lg" variant="light" color="indigo" leftSection={<IconCalendar size="1rem" />}>
              {formatDate(currentTime)}
            </Badge>
            <Badge size="lg" variant="light" color="blue" leftSection={<IconClock size="1rem" />}>
              {formatTime(currentTime)}
            </Badge>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Stack justify="space-between" h="100%">
          <Stack gap="xs">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                component={Link}
                to={item.to}
                label={desktopOpened ? item.label : ""}
                leftSection={<item.icon size="1.2rem" stroke={1.5} />}
                active={location.pathname === item.to}
                style={{
                  padding: desktopOpened ? undefined : "12px",
                  justifyContent: desktopOpened ? undefined : "center",
                }}
              />
            ))}
          </Stack>

          <Badge
            component="a"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            variant="gradient"
            gradient={{ from: "blue", to: "cyan" }}
            style={{
              cursor: "pointer",
              textDecoration: "none",
              width: desktopOpened ? "auto" : "60px",
              textAlign: "center",
            }}
          >
            {desktopOpened ? "Kaizen Tracking System" : "KTS"}
          </Badge>
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  )
}