import type { AITool } from '../types.js';
import { deepResearchTool, executeDeepResearch } from './deep-research.js';
import { thinkLongerTool, executeThinkLonger } from './think-longer.js';

// Tool registry with all available tools
export const AVAILABLE_TOOLS: Record<string, AITool> = {
	'deep_research': deepResearchTool,
	'think_longer': thinkLongerTool
};

// Tool execution parameter types - flexible to accommodate different tool requirements
export type ToolExecutionArgs = Record<string, any>;

// Tool execution function registry
export const TOOL_EXECUTORS: Record<string, (args: any) => Promise<string>> = {
	'deep_research': executeDeepResearch,
	'think_longer': executeThinkLonger
};

/**
 * Get all available tools as an array
 */
export function getAllTools(): AITool[] {
	return Object.values(AVAILABLE_TOOLS);
}

/**
 * Get specific tools by name
 */
export function getTools(toolNames: string[]): AITool[] {
	return toolNames
		.map(name => AVAILABLE_TOOLS[name])
		.filter(Boolean);
}

/**
 * Execute a tool by name with arguments
 */
export async function executeTool(name: string, args: ToolExecutionArgs): Promise<string> {
	const executor = TOOL_EXECUTORS[name];
	if (!executor) {
		throw new Error(`Unknown tool: ${name}`);
	}
	
	try {
		return await executor(args);
	} catch (error) {
		// Log error for debugging but don't expose internal details
		console.error(`Tool execution error for ${name}:`, error);
		throw new Error(`Tool execution failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
	}
}

/**
 * Get display-friendly name for a tool
 */
export function getToolDisplayName(toolName: string): string {
	const displayNames: Record<string, string> = {
		'deep_research': 'Deep Research',
		'think_longer': 'Think Longer'
	};
	return displayNames[toolName] || toolName;
}

/**
 * Get description for a tool from its definition
 */
export function getToolDescription(toolName: string): string {
	const tool = AVAILABLE_TOOLS[toolName];
	return tool?.function.description || 'No description available';
}