import { useState } from "react";
import { MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LocationSelectorProps {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
}

const locations = [
  { id: "chennai", name: "Chennai", areas: ["T. Nagar", "Anna Nagar", "Velachery", "Adyar", "Mylapore"] },
  { id: "bangalore", name: "Bangalore", areas: ["Koramangala", "Indiranagar", "Whitefield", "HSR Layout", "Jayanagar"] },
  { id: "mumbai", name: "Mumbai", areas: ["Bandra", "Andheri", "Powai", "Lower Parel", "Worli"] },
  { id: "delhi", name: "Delhi", areas: ["Connaught Place", "Khan Market", "Karol Bagh", "Lajpat Nagar", "Saket"] },
];

export default function LocationSelector({ selectedLocation, onLocationChange }: LocationSelectorProps) {
  const currentLocation = locations.find(loc => loc.id === selectedLocation) || locations[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="flex items-center space-x-2 text-dark hover:text-primary"
          data-testid="button-location-selector"
        >
          <MapPin className="w-4 h-4" />
          <span className="font-medium">{currentLocation.name}</span>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" data-testid="dropdown-locations">
        {locations.map((location) => (
          <DropdownMenuItem
            key={location.id}
            onClick={() => onLocationChange(location.id)}
            className={`cursor-pointer ${selectedLocation === location.id ? "bg-primary/10" : ""}`}
            data-testid={`option-location-${location.id}`}
          >
            <div className="flex flex-col">
              <span className="font-medium">{location.name}</span>
              <span className="text-sm text-medium">
                {location.areas.slice(0, 3).join(", ")}
                {location.areas.length > 3 && ` +${location.areas.length - 3} more`}
              </span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}