import { NextResponse } from 'next/server';
import { houseCouncilOperations } from '../../../../lib/firestore';

// GET - Fetch all house council members
export async function GET() {
  try {
    const members = await houseCouncilOperations.getAll();
    return NextResponse.json({
      success: true,
      data: members,
      message: 'House council members fetched successfully'
    });
  } catch (error) {
    console.error('Error fetching house council members:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch house council members',
        message: error.message
      },
      { status: 500 }
    );
  }
}

// POST - Add new house council member (Admin functionality - Future)
export async function POST(request) {
  try {
    const data = await request.json();
    
    // Add validation here
    if (!data.name || !data.position || !data.email) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          message: 'Name, position, and email are required'
        },
        { status: 400 }
      );
    }
    
    const newMemberId = await houseCouncilOperations.add(data);
    
    return NextResponse.json({
      success: true,
      data: { id: newMemberId },
      message: 'House council member added successfully'
    }, { status: 201 });
    
  } catch (error) {
    console.error('Error adding house council member:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to add house council member',
        message: error.message
      },
      { status: 500 }
    );
  }
}