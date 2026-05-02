#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

#define MAX_BUSES 10
#define MAX_ROUTES 5
#define MAX_NAME_LENGTH 50

// Structure to store bus information
struct Bus {
    int busId;
    char route[MAX_NAME_LENGTH];
    char status[MAX_NAME_LENGTH];
    int currentLocation;
    int estimatedArrival;
};

// Function declarations
void initializeBuses(struct Bus buses[], int numBuses);
void displayBusStatus(struct Bus buses[], int numBuses);
void updateBusLocation(struct Bus buses[], int numBuses);
void searchBus(struct Bus buses[], int numBuses);
void displayMenu();

int main() {
    struct Bus buses[MAX_BUSES];
    int numBuses = MAX_BUSES;
    int choice;
    
    // Initialize buses
    initializeBuses(buses, numBuses);
    
    while (1) {
        displayMenu();
        printf("Enter your choice: ");
        scanf("%d", &choice);
        
        switch (choice) {
            case 1:
                displayBusStatus(buses, numBuses);
                break;
            case 2:
                updateBusLocation(buses, numBuses);
                break;
            case 3:
                searchBus(buses, numBuses);
                break;
            case 4:
                printf("Thank you for using JustBUSiT!\n");
                exit(0);
            default:
                printf("Invalid choice! Please try again.\n");
        }
    }
    
    return 0;
}

void initializeBuses(struct Bus buses[], int numBuses) {
    char routes[MAX_ROUTES][MAX_NAME_LENGTH] = {
        "Route 1: Downtown Express",
        "Route 2: Airport Shuttle",
        "Route 3: University Loop",
        "Route 4: Shopping Mall Express",
        "Route 5: Hospital Shuttle"
    };
    
    for (int i = 0; i < numBuses; i++) {
        buses[i].busId = i + 1;
        strcpy(buses[i].route, routes[i % MAX_ROUTES]);
        strcpy(buses[i].status, "On Time");
        buses[i].currentLocation = rand() % 100;
        buses[i].estimatedArrival = rand() % 30 + 1;
    }
}

void displayBusStatus(struct Bus buses[], int numBuses) {
    printf("\n=== Current Bus Status ===\n");
    printf("Bus ID\tRoute\t\tStatus\t\tLocation\tETA (min)\n");
    printf("--------------------------------------------------------\n");
    
    for (int i = 0; i < numBuses; i++) {
        printf("%d\t%s\t%s\t%d\t\t%d\n",
               buses[i].busId,
               buses[i].route,
               buses[i].status,
               buses[i].currentLocation,
               buses[i].estimatedArrival);
    }
    printf("\n");
}

void updateBusLocation(struct Bus buses[], int numBuses) {
    int busId;
    printf("Enter Bus ID to update: ");
    scanf("%d", &busId);
    
    if (busId < 1 || busId > numBuses) {
        printf("Invalid Bus ID!\n");
        return;
    }
    
    printf("Enter new location (0-100): ");
    scanf("%d", &buses[busId-1].currentLocation);
    
    printf("Enter estimated arrival time (minutes): ");
    scanf("%d", &buses[busId-1].estimatedArrival);
    
    printf("Enter status (On Time/Delayed): ");
    scanf(" %[^\n]s", buses[busId-1].status);
    
    printf("Bus location updated successfully!\n");
}

void searchBus(struct Bus buses[], int numBuses) {
    int busId;
    printf("Enter Bus ID to search: ");
    scanf("%d", &busId);
    
    if (busId < 1 || busId > numBuses) {
        printf("Invalid Bus ID!\n");
        return;
    }
    
    printf("\n=== Bus Details ===\n");
    printf("Bus ID: %d\n", buses[busId-1].busId);
    printf("Route: %s\n", buses[busId-1].route);
    printf("Status: %s\n", buses[busId-1].status);
    printf("Current Location: %d\n", buses[busId-1].currentLocation);
    printf("Estimated Arrival: %d minutes\n", buses[busId-1].estimatedArrival);
    printf("\n");
}

void displayMenu() {
    printf("\n=== JustBUSiT Bus Tracking System ===\n");
    printf("1. Display All Bus Status\n");
    printf("2. Update Bus Location\n");
    printf("3. Search Bus\n");
    printf("4. Exit\n");
    printf("=====================================\n");
} 