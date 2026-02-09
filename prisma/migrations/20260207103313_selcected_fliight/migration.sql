-- CreateTable
CREATE TABLE "SelectedFlight" (
    "id" TEXT NOT NULL,
    "searchId" TEXT NOT NULL,
    "flightKey" TEXT NOT NULL,
    "fareId" TEXT NOT NULL,
    "flightData" JSONB NOT NULL,
    "fareData" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SelectedFlight_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "SelectedFlight_searchId_key" ON "SelectedFlight"("searchId");

-- AddForeignKey
ALTER TABLE "SelectedFlight" ADD CONSTRAINT "SelectedFlight_searchId_fkey" FOREIGN KEY ("searchId") REFERENCES "Search"("searchId") ON DELETE RESTRICT ON UPDATE CASCADE;
