export interface Trip{

    tripId: string;
    driverId: string;
    driverName: string

}

export interface Feedback{

    tripId: string;
    rating: number;
    onTime: boolean;
    comment?: string;

}

export interface DriverStatistics{

    driverId: string;
    driverName: string;
    tripCount: number;
    ratingCount: number;
    averageRating: number | null;
    feedback: Feedback[]


}